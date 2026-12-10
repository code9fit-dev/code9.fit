// Code9 · Mollie payments.
// Settings: MOLLIE_API_KEY (test_… while testing, live_… when you go live) · C9_SITE_URL (https://code9.fit)
//   One-Time, Starter, Premium → one payment (iDEAL, card, Bancontact… whatever you enabled in Mollie)
//   Subscription               → first payment (sets up the mandate) → Mollie subscription, monthly, same amount
// Mollie calls /api/c9/mollie/webhook with only the payment id; we always fetch the payment from Mollie to read the
// real status, so nobody can fake a "paid" call.
import 'server-only';

const API = 'https://api.mollie.com/v2';
export const mollieReady = () => !!process.env.MOLLIE_API_KEY;

async function call<T = any>(path: string, method: 'GET' | 'POST' | 'DELETE' = 'GET', body?: unknown): Promise<T> {
  const key = process.env.MOLLIE_API_KEY;
  if (!key) throw new Error('MOLLIE_API_KEY is not set');
  const r = await fetch((process.env.C9_MOLLIE_API || API) + path, {
    method, headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined, cache: 'no-store',
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Mollie ${method} ${path}: ${r.status} ${(j as any).detail || (j as any).title || ''}`);
  return j as T;
}
export const euro = (cents: number) => ({ currency: 'EUR', value: (cents / 100).toFixed(2) });

export type MolliePayment = {
  id: string; status: 'open' | 'canceled' | 'pending' | 'authorized' | 'expired' | 'failed' | 'paid';
  amount: { value: string; currency: string }; metadata?: any; sequenceType?: 'oneoff' | 'first' | 'recurring';
  customerId?: string; mandateId?: string; subscriptionId?: string; paidAt?: string; description?: string;
  _links?: { checkout?: { href: string } };
};

export function createPayment(p: { cents: number; description: string; redirectUrl: string; webhookUrl: string; metadata: object; customerId?: string; first?: boolean }) {
  return call<MolliePayment>('/payments', 'POST', {
    amount: euro(p.cents), description: p.description.slice(0, 255), redirectUrl: p.redirectUrl, cancelUrl: p.redirectUrl,
    webhookUrl: p.webhookUrl, metadata: p.metadata, locale: 'en_US',
    ...(p.customerId ? { customerId: p.customerId } : {}), ...(p.first ? { sequenceType: 'first' } : {}),
  });
}
export const getPayment = (id: string) => call<MolliePayment>('/payments/' + encodeURIComponent(id));
export const createCustomer = (email: string, clientId: string) => call<{ id: string }>('/customers', 'POST', { email, metadata: { clientId } });
export function createSubscription(customerId: string, s: { cents: number; description: string; startDate: string; webhookUrl: string; metadata: object; mandateId?: string }) {
  return call<{ id: string; status: string; nextPaymentDate?: string }>(`/customers/${customerId}/subscriptions`, 'POST', {
    amount: euro(s.cents), interval: '1 month', description: s.description.slice(0, 255), startDate: s.startDate,
    webhookUrl: s.webhookUrl, metadata: s.metadata, ...(s.mandateId ? { mandateId: s.mandateId } : {}),
  });
}
export const cancelSubscription = (customerId: string, subscriptionId: string) =>
  call(`/customers/${customerId}/subscriptions/${subscriptionId}`, 'DELETE');

/** Where Mollie sends people back to / calls us on. */
export function siteUrl(reqOrigin?: string): string {
  return (process.env.C9_SITE_URL || reqOrigin || 'https://code9.fit').replace(/\/+$/, '');
}
