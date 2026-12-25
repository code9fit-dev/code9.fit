import { NextRequest, NextResponse } from 'next/server';
import { clientFrom } from '../../../../lib/c9-client';
import { cartLine, applyStudent } from '../../../../lib/c9-pricing';
import { isStudentCode, studentFrom, hasRedeemed } from '../../../../lib/c9-student';
import { getSub, subActive } from '../../../../lib/c9-entitlements';
import { startCheckout } from '../../../../lib/c9-orders';
import { mollieReady } from '../../../../lib/c9-mollie';
import { checkPromo } from '../../../../lib/c9-promo';
import { getConsent, getIntake, setCoaches } from '../../../../lib/c9-intake';

export const dynamic = 'force-dynamic';
const out = (b: unknown, status = 200) => NextResponse.json(b, { status, headers: { 'Cache-Control': 'no-store' } });

// POST { tier, program, coaches?, code?, consent: { terms, waiver } } → { checkoutUrl } (Mollie) or { redirect } (free)
// The price is always rebuilt here on the server (cartLine + student code); the browser's amount is never used.
export async function POST(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return out({ error: 'Please log in first.', login: true }, 401);
  const b = await req.json().catch(() => ({} as any));
  const res = await cartLine(b.tier, b.program || null, b.coaches);
  if ('error' in res) return out(res, 400);
  let line = res.line, student: string | null = null;
  if (line.billing === 'free') return out({ redirect: '/code9-dashboard.html' });   // Free → straight to the dashboard and the AI coach

  const coached = line.tier === 'subscription' || line.tier === 'premium';
  // Health + coaching-data consent can come from onboarding (stored, dated) or from the cart's boxes.
  const K = await getConsent(c.id), intake = await getIntake(c.id);
  const health = !!(b.consent?.health || K.health?.given), data = !!(b.consent?.data || K.coaching?.given);
  if (!b.consent?.terms || !b.consent?.waiver || !health || (coached && !data))
    return out({ error: 'Please tick all the boxes to continue.' }, 400);
  if (intake?.medical && !coached && !b.consent?.doctor && !b.consent?.health)
    return out({ error: 'Please confirm you’ve checked with your doctor or physio.', field: 'doctor' }, 400);
  if (line.tier === 'subscription' && Array.isArray(b.coachIds)) {   // which coaches (b.coaches = how many)
    const r = await setCoaches(c.id, b.coachIds, line.coaches || 1);
    if ('error' in r) return out(r, 400);
  }
  let promo: { code: string; subscription: 'once' | 'every' } | null = null;
  if (b.code && !isStudentCode(b.code)) {               // a promotion code: must still be valid now, or we say so
    const r = await checkPromo(String(b.code), line, c);
    if (!r.ok) return out({ error: r.message, field: 'code' }, 400);
    line = r.line; promo = { code: r.promo.code, subscription: r.promo.subscription };
  } else if (b.code) {
    const code = isStudentCode(b.code), s = studentFrom(req);
    if (code && s && !(await hasRedeemed(s))) { const after = applyStudent(line, code); if (after.discount) { line = after; student = s; } }
  }
  if (line.billing === 'monthly') {
    const sub = await getSub(c.id);
    if (sub && sub.status === 'active' && subActive(sub)) return out({ error: 'You already have an active Subscription. Change it from your account.' }, 409);
  }
  if (!mollieReady()) return out({ error: 'Payments aren’t switched on yet. Please try again soon.' }, 503);
  try {
    const r = await startCheckout(c, line, { origin: req.nextUrl.origin, student, promo, consent: { terms: true, waiver: true, health: true, data: coached } });
    return out(r);
  } catch (e) {
    console.error('[c9] checkout failed', e);
    return out({ error: 'We couldn’t start the payment. Please try again in a minute.' }, 502);
  }
}
