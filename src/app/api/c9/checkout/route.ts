import { NextRequest, NextResponse } from 'next/server';
import { clientFrom } from '../../../../lib/c9-client';
import { cartLine, applyStudent } from '../../../../lib/c9-pricing';
import { isStudentCode, studentFrom, hasRedeemed } from '../../../../lib/c9-student';
import { getSub, subActive } from '../../../../lib/c9-entitlements';
import { startCheckout, fileFor } from '../../../../lib/c9-orders';
import { mollieReady } from '../../../../lib/c9-mollie';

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
  if (line.billing === 'free') return out({ redirect: line.programId ? `/code9-${fileFor(line.programId)}.html` : '/code9-find-your-program.html' });

  const coached = line.tier === 'subscription' || line.tier === 'premium';
  if (!b.consent?.terms || !b.consent?.waiver || !b.consent?.health || (coached && !b.consent?.data))
    return out({ error: 'Please tick all the boxes to continue.' }, 400);
  if (b.code) {
    const code = isStudentCode(b.code), s = studentFrom(req);
    if (code && s && !(await hasRedeemed(s))) { const after = applyStudent(line, code); if (after.discount) { line = after; student = s; } }
  }
  if (line.billing === 'monthly') {
    const sub = await getSub(c.id);
    if (sub && sub.status === 'active' && subActive(sub)) return out({ error: 'You already have an active Subscription. Change it from your account.' }, 409);
  }
  if (!mollieReady()) return out({ error: 'Payments aren’t switched on yet. Please try again soon.' }, 503);
  try {
    const r = await startCheckout(c, line, { origin: req.nextUrl.origin, student, consent: { terms: true, waiver: true, health: true, data: coached } });
    return out(r);
  } catch (e) {
    console.error('[c9] checkout failed', e);
    return out({ error: 'We couldn’t start the payment. Please try again in a minute.' }, 502);
  }
}
