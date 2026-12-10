import { NextRequest, NextResponse } from 'next/server';
import { isStudentEmail, startVerification, sendCodeEmail, sendTooMany, hasRedeemed, VERIFY_COOKIE, VERIFY_MINUTES } from '@/lib/c9-student';

export const dynamic = 'force-dynamic';

// POST { email } → emails a 6-digit code to a student address.
export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const { email } = await req.json().catch(() => ({ email: '' }));
  if (!isStudentEmail(email))
    return NextResponse.json({ error: 'Please use your student email (for example name@student.uva.nl).' }, { status: 400 });
  if (await hasRedeemed(email))
    return NextResponse.json({ error: 'This student email has already used the code.' }, { status: 409 });
  if (sendTooMany(ip))
    return NextResponse.json({ error: `Too many tries. Please wait ${VERIFY_MINUTES} minutes.` }, { status: 429 });
  const v = startVerification(email);
  if (!(await sendCodeEmail(v.email, v.code)))
    return NextResponse.json({ error: 'We couldn’t send the email right now. Please try again later.' }, { status: 502 });
  const res = NextResponse.json({ ok: true, minutes: VERIFY_MINUTES });
  res.cookies.set(VERIFY_COOKIE, v.cookie, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: VERIFY_MINUTES * 60 });
  return res;
}
