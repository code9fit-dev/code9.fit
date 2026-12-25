import { NextRequest, NextResponse } from 'next/server';
import { validEmail, sessionFor, touchClient, wrongLogin, loginBlocked, CLIENT_COOKIE, CLIENT_DAYS, cookieOpts } from '../../../../../lib/c9-client';
import { checkPassword, pwLocked } from '../../../../../lib/c9-password';

export const dynamic = 'force-dynamic';
const WRONG = 'That email and password don’t match. Forgot it? Log in with an email code instead.';

// POST { email, password } → logged in for 89 days. One answer for "unknown email" and "wrong password".
export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (loginBlocked(ip)) return NextResponse.json({ error: 'Too many tries. Please wait a few minutes.' }, { status: 429 });
  const { email, password } = await req.json().catch(() => ({ email: '', password: '' }));
  if (!validEmail(email) || !password) return NextResponse.json({ error: 'Please enter your email and password.' }, { status: 400 });
  if (await pwLocked(email)) return NextResponse.json({ error: 'Too many wrong passwords. Wait 15 minutes, or log in with an email code.', code: true }, { status: 429 });
  if (!(await checkPassword(email, password))) { wrongLogin(ip); return NextResponse.json({ error: WRONG }, { status: 400 }); }
  const s = sessionFor(email, 'password');
  await touchClient(s);
  const res = NextResponse.json({ ok: true, email: s.email });
  res.cookies.set(CLIENT_COOKIE, s.cookie, cookieOpts(CLIENT_DAYS * 86400));
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
