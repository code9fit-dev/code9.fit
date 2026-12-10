import { NextResponse } from 'next/server';
import { CLIENT_COOKIE } from '../../../../lib/c9-client';

export const dynamic = 'force-dynamic';
export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(CLIENT_COOKIE);
  return res;
}
