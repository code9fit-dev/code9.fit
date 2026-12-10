// Code9 · student code (C9STUDY) + student-email check (server only).
//
// How it works
//   1. Client enters the code in the cart → asked for their student email.
//   2. We email a 6-digit code (valid 13 minutes) via Resend → they type it in.
//   3. Verified → a signed cookie says "student" for 89 days, and the cart drops one Fibonacci step.
//   4. One use per student email: your checkout calls redeemStudentCode(email) once payment succeeds.
//
// Settings (Vercel → Project → Settings → Environment Variables):
//   C9_SESSION_SECRET          already set for admin (32+ characters) — reused to sign student cookies
//   RESEND_API_KEY             to send the 6-digit code
//   C9_MAIL_FROM               e.g. "Code9 Fitness <hello@code9.fit>"  (domain must be verified in Resend)
//   RESEND_STUDENT_AUDIENCE_ID optional: students who tick "send me student offers" are added here
//   UPSTASH_REDIS_REST_URL     storage for "who already used the code" (Vercel → Storage → Upstash Redis)
//   UPSTASH_REDIS_REST_TOKEN   (without these two, use is remembered in memory only — fine to test, NOT for live)
import 'server-only';
import { createHmac, randomInt, timingSafeEqual, createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';

/* ---------- Codes you hand out ---------- */
export const STUDENT_CODES: Record<string, { active: boolean }> = {
  C9STUDY: { active: true },
};
export const isStudentCode = (c: string | null | undefined) => {
  const k = String(c || '').trim().toUpperCase();
  return !!STUDENT_CODES[k]?.active ? k : null;
};

/* ---------- Which emails count as student emails ----------
   Any domain that starts with "student." / "students." / "st." / "umail." counts, plus the list below.
   Add schools here as you meet them (domain after the @, lower case). */
const STUDENT_DOMAINS = new Set([
  'hva.nl', 'wur.nl', 'tilburguniversity.edu', 'student.uva.nl', 'student.vu.nl',
  'hotelschool.nl', // Hotelschool The Hague
]);
export function isStudentEmail(email: string): boolean {
  const m = /^[^\s@]+@([a-z0-9.-]+\.[a-z]{2,})$/i.exec(String(email || '').trim());
  if (!m) return false;
  const d = m[1].toLowerCase();
  return STUDENT_DOMAINS.has(d) || /^(student|students|st|umail)\./.test(d) || /\.(edu)$/.test(d);
}

/* ---------- Signed cookies (same secret as admin) ---------- */
export const VERIFY_COOKIE = 'c9_sv';       // pending 6-digit check
export const STUDENT_COOKIE = 'c9_student'; // verified student
export const VERIFY_MINUTES = 13;
export const STUDENT_DAYS = 89;

function secret(): string {
  const s = process.env.C9_SESSION_SECRET || '';
  if (s.length < 32) throw new Error('C9_SESSION_SECRET is missing or shorter than 32 characters');
  return s;
}
const sign = (data: string) => createHmac('sha256', secret()).update(data).digest('base64url');
const pack = (o: object) => { const b = Buffer.from(JSON.stringify(o)).toString('base64url'); return `${b}.${sign(b)}`; };
function unpack(v: string | undefined): any | null {
  if (!v || !v.includes('.')) return null;
  const [b, s] = v.split('.');
  const x = Buffer.from(s), y = Buffer.from(sign(b));
  if (x.length !== y.length || !timingSafeEqual(x, y)) return null;
  try { const p = JSON.parse(Buffer.from(b, 'base64url').toString()); return p.exp > Date.now() ? p : null; } catch { return null; }
}
const hashCode = (email: string, code: string) => createHash('sha256').update(email + ':' + code + ':' + secret()).digest('base64url');

/** Step 1: make a 6-digit code and the pending cookie. */
export function startVerification(email: string) {
  const e = email.trim().toLowerCase();
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  const cookie = pack({ e, h: hashCode(e, code), n: 0, exp: Date.now() + VERIFY_MINUTES * 60e3 });
  return { email: e, code, cookie };
}

/** Step 2: check the 6 digits. Returns the student cookie on success. */
export function finishVerification(pending: string | undefined, code: string): { email: string; cookie: string } | null {
  const p = unpack(pending);
  if (!p) return null;
  const want = Buffer.from(p.h), got = Buffer.from(hashCode(p.e, String(code || '').replace(/\D/g, '')));
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  return { email: p.e, cookie: pack({ e: p.e, exp: Date.now() + STUDENT_DAYS * 864e5 }) };
}

/** The verified student email on this request, or null. */
export function studentFrom(req: NextRequest): string | null {
  const p = unpack(req.cookies.get(STUDENT_COOKIE)?.value);
  return p?.e || null;
}

/* ---------- One use per student email ---------- */
const mem = new Set<string>();
const key = (email: string) => 'c9:student-used:' + createHash('sha256').update(email.toLowerCase()).digest('hex');
async function redis(cmd: (string | number)[]): Promise<any> {
  // Upstash names, or the KV_* names Vercel's Upstash integration adds
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL, token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return undefined;
  const r = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(cmd), cache: 'no-store' });
  if (!r.ok) throw new Error('Redemption store unavailable');
  return (await r.json()).result;
}
export async function hasRedeemed(email: string): Promise<boolean> {
  const r = await redis(['EXISTS', key(email)]);
  return r === undefined ? mem.has(key(email)) : r === 1;
}
/** Call from your checkout AFTER payment succeeds, with the verified student email. */
export async function redeemStudentCode(email: string): Promise<void> {
  const r = await redis(['SET', key(email), new Date().toISOString()]);
  if (r === undefined) mem.add(key(email));
}

/* ---------- Email: send the 6-digit code; save offer opt-ins ---------- */
export async function sendCodeEmail(email: string, code: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY, from = process.env.C9_MAIL_FROM;
  if (!apiKey || !from) return false;
  const html = `<div style="font-family:Arial,sans-serif;color:#13201C;max-width:460px">
<p style="letter-spacing:.2em;font-size:12px;color:#94703F;text-transform:uppercase">Code9 Fitness · student price</p>
<p>Your code:</p><p style="font-size:32px;font-weight:700;letter-spacing:.2em;margin:8px 0">${code}</p>
<p>It works for ${VERIFY_MINUTES} minutes. Didn't ask for this? You can ignore this email.</p></div>`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [email], subject: `${code} is your Code9 student code`, html }),
  });
  return r.ok;
}
export async function saveOfferOptIn(email: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY, aud = process.env.RESEND_STUDENT_AUDIENCE_ID;
  if (!apiKey || !aud) return;
  await fetch(`https://api.resend.com/audiences/${aud}/contacts`, {
    method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, unsubscribed: false }),
  }).catch(() => {});
}

/* ---------- Brakes (per server instance): 5 code emails and 5 wrong codes per IP per 13 minutes ---------- */
function brake(map: Map<string, { n: number; until: number }>, ip: string): boolean {
  const t = map.get(ip);
  if (!t || t.until < Date.now()) { map.set(ip, { n: 1, until: Date.now() + VERIFY_MINUTES * 60e3 }); return false; }
  t.n++; return t.n > 5;
}
const sends = new Map<string, { n: number; until: number }>(), wrong = new Map<string, { n: number; until: number }>();
export const sendTooMany = (ip: string) => brake(sends, ip);
export const wrongTooMany = (ip: string) => brake(wrong, ip);
export const wrongBlocked = (ip: string) => { const t = wrong.get(ip); return !!t && t.until > Date.now() && t.n >= 5; };
