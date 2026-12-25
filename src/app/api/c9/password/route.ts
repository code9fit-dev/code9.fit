import { NextRequest, NextResponse } from 'next/server';
import { clientFrom, sessionInfo } from '../../../../lib/c9-client';
import { hasPassword, setPassword, passwordProblem, checkPassword, pwLocked } from '../../../../lib/c9-password';
import { audit } from '../../../../lib/c9-admin';

export const dynamic = 'force-dynamic';
const FRESH_CODE_MIN = 30;   // after an email-code login, a new password can be set without the old one (= "forgot password")

// GET → { hasPassword, needsCurrent }
// POST { password, current? } → set or change the password of the logged-in client.
//   First password: no current needed. Changing: current password, or an email-code login in the last 30 minutes.
export async function GET(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return NextResponse.json({ loggedIn: false }, { status: 401 });
  const has = await hasPassword(c.id), s = sessionInfo(req);
  return NextResponse.json({ hasPassword: has, needsCurrent: has && !(s.via === 'code' && Date.now() - s.at < FRESH_CODE_MIN * 60e3) });
}
export async function POST(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return NextResponse.json({ error: 'Please log in first.' }, { status: 401 });
  const { password, current } = await req.json().catch(() => ({} as any));
  const bad = passwordProblem(password, c.email);
  if (bad) return NextResponse.json({ error: bad, field: 'password' }, { status: 400 });
  const has = await hasPassword(c.id), s = sessionInfo(req);
  const freshCode = s.via === 'code' && Date.now() - s.at < FRESH_CODE_MIN * 60e3;
  if (has && !freshCode) {
    if (await pwLocked(c.email)) return NextResponse.json({ error: 'Too many wrong passwords. Wait 15 minutes, or log in with an email code.' }, { status: 429 });
    if (!current || !(await checkPassword(c.email, current))) return NextResponse.json({ error: 'Your current password is wrong. Forgot it? Log out and log in with an email code.', field: 'current' }, { status: 400 });
  }
  await setPassword(c.id, String(password));
  await audit(c.id, 'client', has ? 'Password changed' : 'Password created');
  return NextResponse.json({ ok: true });
}
