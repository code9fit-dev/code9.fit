import { NextRequest, NextResponse } from 'next/server';
import { finishLogin, touchClient, wrongLogin, loginBlocked, LOGIN_COOKIE, CLIENT_COOKIE, CLIENT_DAYS, cookieOpts } from '../../../../../lib/c9-client';

export const dynamic = 'force-dynamic';

// POST { code } → checks the 6 digits; on success the browser is logged in for 89 days.
export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (loginBlocked(ip)) return NextResponse.json({ error: 'Too many wrong codes. Please wait a few minutes.' }, { status: 429 });
  const { code } = await req.json().catch(() => ({ code: '' }));
  const ok = finishLogin(req.cookies.get(LOGIN_COOKIE)?.value, code);
  if (!ok) { wrongLogin(ip); return NextResponse.json({ error: 'That code is wrong or has expired.' }, { status: 400 }); }
  await touchClient(ok);
  const res = NextResponse.json({ ok: true, email: ok.email });
  res.cookies.set(CLIENT_COOKIE, ok.cookie, cookieOpts(CLIENT_DAYS * 86400));
  res.cookies.delete(LOGIN_COOKIE);
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
