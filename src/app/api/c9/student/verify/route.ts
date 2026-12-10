import { NextRequest, NextResponse } from 'next/server';
import { finishVerification, saveOfferOptIn, wrongBlocked, wrongTooMany, VERIFY_COOKIE, STUDENT_COOKIE, STUDENT_DAYS } from '@/lib/c9-student';

export const dynamic = 'force-dynamic';

// POST { code, offers } → checks the 6 digits; on success marks this browser as a verified student.
export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (wrongBlocked(ip)) return NextResponse.json({ error: 'Too many wrong codes. Please wait a few minutes.' }, { status: 429 });
  const { code, offers } = await req.json().catch(() => ({ code: '', offers: false }));
  const ok = finishVerification(req.cookies.get(VERIFY_COOKIE)?.value, code);
  if (!ok) { wrongTooMany(ip); return NextResponse.json({ error: 'That code is wrong or has expired.' }, { status: 400 }); }
  if (offers === true) await saveOfferOptIn(ok.email);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(STUDENT_COOKIE, ok.cookie, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: STUDENT_DAYS * 86400 });
  res.cookies.delete(VERIFY_COOKIE);
  return res;
}
