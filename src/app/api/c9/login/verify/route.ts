import { NextRequest, NextResponse } from 'next/server';
import { verifyLoginCode, touchClient, wrongLogin, loginBlocked, LOGIN_COOKIE, CLIENT_COOKIE, CLIENT_DAYS, cookieOpts } from '../../../../../lib/c9-client';

export const dynamic = 'force-dynamic';

// POST { code, email } → checks the 6 digits; on success the browser is logged in for 89 days.
export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (loginBlocked(ip)) return NextResponse.json({ error: 'Too many wrong codes. Please wait a few minutes.' }, { status: 429 });
  const { code, email } = await req.json().catch(() => ({ code: '', email: '' }));
  const r = await verifyLoginCode(req.cookies.get(LOGIN_COOKIE)?.value, String(email || ''), String(code || ''));
  if (!r.ok) {
    wrongLogin(ip);
    const error = r.why === 'expired' ? 'That code has expired. Tap “send a new code” for a fresh one.'
      : r.why === 'locked' ? 'Too many wrong codes for this email. Ask for a new code in a few minutes.'
      : r.why === 'no_email' ? 'Enter your email first, then the code.'
      : 'That code isn’t right. Use the code from the newest email.';
    return NextResponse.json({ error, why: r.why }, { status: 400 });
  }
  const ok = r.client;
  await touchClient(ok);
  const res = NextResponse.json({ ok: true, email: ok.email });
  res.cookies.set(CLIENT_COOKIE, ok.cookie, cookieOpts(CLIENT_DAYS * 86400));
  res.cookies.delete(LOGIN_COOKIE);
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
