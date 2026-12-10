import { NextRequest, NextResponse } from 'next/server';
import { clientFrom, sendMail, mailShell } from '../../../../../lib/c9-client';
import { getSub, saveSub } from '../../../../../lib/c9-entitlements';
import { cancelSubscription } from '../../../../../lib/c9-mollie';

export const dynamic = 'force-dynamic';

// POST → stops future payments; access stays until the paid month ends.
export async function POST(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return NextResponse.json({ error: 'Please log in.' }, { status: 401 });
  const s = await getSub(c.id);
  if (!s || s.status !== 'active') return NextResponse.json({ error: 'No active subscription.' }, { status: 400 });
  if (s.customerId && s.subscriptionId) {
    try { await cancelSubscription(s.customerId, s.subscriptionId); }
    catch (e) { console.error('[c9] cancel failed', e); return NextResponse.json({ error: 'We couldn’t cancel right now. Please try again, or email code9.fit@proton.me.' }, { status: 502 }); }
  }
  await saveSub(c.id, { ...s, status: 'canceled', canceledAt: new Date().toISOString() });
  const until = s.paidUntil ? new Date(s.paidUntil).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'the end of this month';
  await sendMail(c.email, 'Your Code9 Subscription is cancelled', mailShell('subscription', `<p>Done: no more payments. You keep full access until ${until}.</p>`));
  return NextResponse.json({ ok: true, until: s.paidUntil || null });
}
