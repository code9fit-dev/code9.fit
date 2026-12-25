import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, SESSION_HOURS, getAdminRecord, saveAdminRecord, tokenHash, hashAdminPassword, makeSession, tooMany, failed, cleared } from '../../../../../lib/c9-auth';
import { passwordProblem } from '../../../../../lib/c9-password';
import { cleanEmail } from '../../../../../lib/c9-client';
import { timingSafeEqual } from 'node:crypto';

export const dynamic = 'force-dynamic';
const out = (b: unknown, s = 200) => NextResponse.json(b, { status: s, headers: { 'Cache-Control': 'no-store' } });

// POST { email, token, password } → sets an invited admin's own password (once) and logs them in.
export async function POST(req: NextRequest) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'local';
  if (tooMany(ip)) return out({ error: 'Too many attempts. Wait 15 minutes.' }, 429);
  const b = await req.json().catch(() => ({} as any));
  const email = cleanEmail(b.email || ''), token = String(b.token || '');
  const rec = email ? await getAdminRecord(email) : null;
  const want = Buffer.from(rec?.invite?.token || 'x'), got = Buffer.from(tokenHash(token));
  const valid = !!rec && !rec.hash && !!rec.invite && rec.invite.exp > Date.now() && want.length === got.length && timingSafeEqual(want, got);
  if (!valid) { failed(ip); return out({ error: 'This link is no longer valid. Ask Michael for a new one.' }, 400); }
  const problem = passwordProblem(b.password, email);
  if (problem) return out({ error: problem, field: 'password' }, 400);
  rec!.hash = hashAdminPassword(String(b.password)); rec!.invite = null; rec!.lastLogin = new Date().toISOString();
  await saveAdminRecord(rec!);
  cleared(ip);
  const res = out({ ok: true, email, role: 'admin' });
  res.cookies.set(ADMIN_COOKIE, makeSession(email), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: SESSION_HOURS * 3600 });
  return res;
}
