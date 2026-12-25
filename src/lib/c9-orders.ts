// Code9 · orders: create the Mollie checkout for a cart line, and fulfil it when Mollie says "paid".
import 'server-only';
import { randomBytes } from 'node:crypto';
import { getJSON, setJSON, once, redis } from './c9-store';
import { type Client, sendMail, mailShell, touchClient } from './c9-client';
import { type CartLine } from './c9-pricing';
import { findProgram } from './c9-catalogue';
import { grant, getSub, saveSub, addDays, addMonth, premiumIncrement, PREMIUM_ONLINE_DAYS, type Sub } from './c9-entitlements';
import { redeemPromo } from './c9-promo';
import { createPayment, createCustomer, createSubscription, getPayment, siteUrl, type MolliePayment } from './c9-mollie';
import { redeemStudentCode } from './c9-student';

export type Order = {
  id: string; clientId: string; email: string; line: CartLine; student?: string | null;
  promo?: { code: string; subscription: 'once' | 'every' } | null;
  status: 'open' | 'paid' | 'failed' | 'canceled' | 'expired'; createdAt: string; paidAt?: string; paymentId?: string;
  consent: { terms: boolean; waiver: boolean; health?: boolean; data?: boolean; at: string };
};
const orderKey = (id: string) => 'c9:order:' + id;
export const getOrder = (id: string) => getJSON<Order>(orderKey(id));
const saveOrder = (o: Order) => setJSON(orderKey(o.id), o);
const admin = () => (process.env.C9_ADMIN_EMAIL || 'code9.fit@proton.me').split(',')[0].trim();
const programLink = (base: string, programId: string | null) => {
  const p = programId ? findProgram(programId) : null;
  return p ? `${base}/code9-${fileFor(p.id)}.html` : `${base}/code9-account.html`;
};
// program id → page file (most are the same; a few pages have shorter names)
const FILES: Record<string, string> = { 'fat-to-fit-base': 'fat-to-fit', 'fat-to-fit-advanced-metcon': 'fat-to-fit-advanced' };
export const fileFor = (id: string) => FILES[id] || id;

/** Creates the order + Mollie payment and returns the checkout URL to send the client to. */
export async function startCheckout(c: Client, line: CartLine, opts: { origin: string; student?: string | null; promo?: Order['promo']; consent: { terms: boolean; waiver: boolean; health?: boolean; data?: boolean } }): Promise<{ checkoutUrl: string; orderId: string }> {
  const base = siteUrl(opts.origin);
  const id = 'o_' + randomBytes(9).toString('base64url');
  const order: Order = { id, clientId: c.id, email: c.email, line, student: opts.student || null, promo: opts.promo || null, status: 'open', createdAt: new Date().toISOString(),
    consent: { ...opts.consent, at: new Date().toISOString() } };
  await saveOrder(order);
  await redis(['SADD', 'c9:orders:' + c.id, id]);
  await touchClient(c);
  const common = { cents: line.cents, description: line.title + (line.billing === 'monthly' ? ' · first month' : ''),
    redirectUrl: `${base}/code9-thanks.html?order=${id}`, webhookUrl: `${base}/api/c9/mollie/webhook`, metadata: { orderId: id, clientId: c.id } };
  let pay: MolliePayment;
  if (line.billing === 'monthly') {
    const sub = await getSub(c.id);
    const customerId = sub?.customerId || (await createCustomer(c.email, c.id)).id;
    await saveSub(c.id, { ...(sub || {}), status: sub && (sub.status === 'active') ? sub.status : 'pending', coaches: line.coaches || 1, program: line.programId, customerId, cents: line.cents } as Sub);
    pay = await createPayment({ ...common, customerId, first: true });
  } else {
    pay = await createPayment(common);
  }
  order.paymentId = pay.id; await saveOrder(order);
  const href = pay._links?.checkout?.href;
  if (!href) throw new Error('Mollie returned no checkout link');
  return { checkoutUrl: href, orderId: id };
}

/** Webhook: read the payment from Mollie and act on it (safe to call many times). */
export async function handlePayment(paymentId: string, origin: string): Promise<string> {
  const pay = await getPayment(paymentId);
  const base = siteUrl(origin);
  // Monthly renewals (created by the Mollie subscription itself)
  if (pay.subscriptionId && pay.sequenceType === 'recurring') {
    const clientId = pay.metadata?.clientId;
    if (!clientId) return 'renewal without client';
    const sub = await getSub(clientId);
    if (!sub) return 'renewal for unknown subscription';
    if (pay.status === 'paid' && await once('c9:paid:' + pay.id)) {
      const from = sub.paidUntil && new Date(sub.paidUntil) > new Date() ? sub.paidUntil : new Date().toISOString();
      await saveSub(clientId, { ...sub, paidUntil: addMonth(from), status: sub.status === 'canceled' ? 'canceled' : 'active' });
      return 'renewed';
    }
    if (pay.status === 'failed' && await once('c9:failed:' + pay.id)) {
      const c = await redis(['HGET', 'c9:client:' + clientId, 'email']);
      if (c) await sendMail(c, 'Your Code9 payment didn’t go through', mailShell('subscription', `<p>This month’s payment for your Code9 Subscription failed. Your access stays open for a few days; please check your bank or card, or pick a new payment method by starting the subscription again from your account.</p><p><a href="${base}/code9-account.html">Your account</a></p>`));
      await sendMail(admin(), 'Code9 · a subscription payment failed', mailShell('admin', `<p>Payment ${pay.id} for client ${c || clientId} failed.</p>`));
      return 'renewal failed';
    }
    return 'renewal ' + pay.status;
  }

  const orderId = pay.metadata?.orderId;
  const order = orderId ? await getOrder(orderId) : null;
  if (!order) return 'unknown order';
  if (pay.status !== 'paid') {
    if (['failed', 'canceled', 'expired'].includes(pay.status) && order.status === 'open') { order.status = pay.status as Order['status']; await saveOrder(order); }
    return 'status ' + pay.status;
  }
  if (!(await once('c9:paid:' + pay.id))) return 'already done';

  order.status = 'paid'; order.paidAt = pay.paidAt || new Date().toISOString(); await saveOrder(order);
  const L = order.line, now = new Date().toISOString(), P = L.programId ? findProgram(L.programId) : null;
  let what = '';
  if (L.tier === 'one-time' && L.programId) {
    await grant(order.clientId, L.programId, { kind: 'onetime', at: now, ref: order.id });
    what = `${P?.name || L.programId} is yours: online and as a PDF to keep.`;
  } else if (L.tier === 'premium') {
    if (L.programId) await grant(order.clientId, L.programId, { kind: 'premium', at: now, until: addDays(now, PREMIUM_ONLINE_DAYS), ref: order.id });
    const n = await premiumIncrement();
    what = `Premium is live${P ? ' for ' + P.name : ''}: 9 weeks online, and your coach tracks every set with you.` + (L.stage === 'founding' ? ` You’re OG ${Math.min(n, 33)} of 33.` : '');
  } else if (L.tier === 'subscription') {
    const sub = (await getSub(order.clientId)) || ({ status: 'pending', coaches: L.coaches || 1 } as Sub);
    const customerId = pay.customerId || sub.customerId!;
    const start = new Date(); start.setUTCMonth(start.getUTCMonth() + 1);
    const monthly = order.promo && order.promo.subscription === 'once' && L.listCents ? L.listCents : L.cents;   // first-month-only promos go back to the normal price
    const ms = await createSubscription(customerId, { cents: monthly, description: `${L.title} · ${order.id}`, startDate: start.toISOString().slice(0, 10),
      webhookUrl: `${base}/api/c9/mollie/webhook`, metadata: { clientId: order.clientId, orderId: order.id }, mandateId: pay.mandateId });
    await saveSub(order.clientId, { ...sub, status: 'active', coaches: L.coaches || 1, program: L.programId, customerId, mandateId: pay.mandateId,
      subscriptionId: ms.id, startedAt: now, paidUntil: addMonth(now), cents: monthly });
    what = `Your Code9 Subscription (${L.coaches === 1 ? '1 coach' : L.coaches + ' coaches'}) is active: every 9-week program online, tracked with you. Billed monthly, cancel anytime from your account.`;
  }
  if (order.student) await redeemStudentCode(order.student).catch(() => {});
  if (order.promo) await redeemPromo(order.promo.code, order.clientId).catch(() => {});
  const link = programLink(base, L.programId);
  await sendMail(order.email, 'Welcome to Code9 — you’re in', mailShell('welcome', `<p>${what}</p><p><a href="${link}" style="display:inline-block;background:#13201C;color:#F5F1EA;padding:12px 20px;border-radius:99px;text-decoration:none;font-weight:700">Open my program</a></p><p>Log in with this email address (we send you a 6-digit code). Paid: €${(L.cents / 100).toFixed(2)}${L.billing === 'monthly' ? ' per month' : ''}.</p>`));
  await sendMail(admin(), `Code9 · new ${L.tier} · ${order.email}`, mailShell('new client', `<p><b>${order.email}</b> bought <b>${L.title}</b> for €${(L.cents / 100).toFixed(2)}${L.billing === 'monthly' ? '/month' : ''}${order.student ? ' (student price)' : ''}.</p>`));
  return 'fulfilled ' + L.tier;
}
