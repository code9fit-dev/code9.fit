import { NextRequest, NextResponse } from 'next/server';
import { startLogin, rememberLoginCode, sendLoginEmail, validEmail, loginSendTooMany, LOGIN_COOKIE, LOGIN_MINUTES, cookieOpts } from '../../../../../lib/c9-client';

export const dynamic = 'force-dynamic';

// POST { email } → emails a 6-digit login code (13 minutes). Same answer whether or not the email is known.
export async function POST(req: NextRequest) {
  const { email } = await req.json().catch(() => ({ email: '' }));
  if (!validEmail(email)) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  if (await loginSendTooMany(email)) return NextResponse.json({ error: 'Too many codes asked for this email. Please wait a few minutes.' }, { status: 429 });
  const s = startLogin(email);
  await rememberLoginCode(s.email, s.code);
  const sent = await sendLoginEmail(s.email, s.code);
  if (!sent && process.env.NODE_ENV === 'production') return NextResponse.json({ error: 'We couldn’t send the email right now. Please try again in a minute.' }, { status: 502 });
  const res = NextResponse.json({ ok: true, ...(process.env.C9_DEV_LOGIN_CODES === '1' && process.env.NODE_ENV !== 'production' ? { devCode: s.code } : {}) });
  res.cookies.set(LOGIN_COOKIE, s.cookie, cookieOpts(LOGIN_MINUTES * 60));
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
