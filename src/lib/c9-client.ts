// Code9 · client login: email + 6-digit code (no passwords to forget or leak).
//   1. POST /api/c9/login/start  { email }  → code emailed via Resend (valid 13 min), pending cookie c9_lv
//   2. POST /api/c9/login/verify { code, email } → signed cookie c9_client for 89 days = "who's logged in"
// The client ID is stable per email (c9_ + 16 hex), so purchases, logs and reports follow the person on any device.
import 'server-only';
import { createHash, createHmac, randomInt, timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { redis, getJSON, setJSON } from './c9-store';

export const CLIENT_COOKIE = 'c9_client';
export const LOGIN_COOKIE = 'c9_lv';
export const LOGIN_MINUTES = 13;
export const CLIENT_DAYS = 89;

function secret(): string {
  const s = process.env.C9_SESSION_SECRET || '';
  if (s.length < 32) throw new Error('C9_SESSION_SECRET is missing or shorter than 32 characters');
  return s;
}
const sign = (d: string) => createHmac('sha256', secret()).update('client:' + d).digest('base64url');
const pack = (o: object) => { const b = Buffer.from(JSON.stringify(o)).toString('base64url'); return `${b}.${sign(b)}`; };
function unpack(v: string | undefined): any | null {
  if (!v || !v.includes('.')) return null;
  const [b, s] = v.split('.');
  const x = Buffer.from(s), y = Buffer.from(sign(b));
  if (x.length !== y.length || !timingSafeEqual(x, y)) return null;
  try { const p = JSON.parse(Buffer.from(b, 'base64url').toString()); return p.exp > Date.now() ? p : null; } catch { return null; }
}
export const cleanEmail = (e: string) => String(e || '').trim().toLowerCase();
export const validEmail = (e: string) => /^[^\s@]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(cleanEmail(e)) && cleanEmail(e).length <= 120;
export const clientIdFor = (email: string) => 'c9_' + createHash('sha256').update('c9client:' + cleanEmail(email)).digest('hex').slice(0, 16);
const codeHash = (e: string, c: string) => createHash('sha256').update(e + ':' + c + ':' + secret()).digest('base64url');

export type Client = { id: string; email: string };

export function startLogin(email: string) {
  const e = cleanEmail(email);
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  return { email: e, code, cookie: pack({ e, h: codeHash(e, code), exp: Date.now() + LOGIN_MINUTES * 60e3 }) };
}
export function finishLogin(pending: string | undefined, code: string): (Client & { cookie: string }) | null {
  const p = unpack(pending);
  if (!p || !p.h) return null;
  const want = Buffer.from(p.h), got = Buffer.from(codeHash(p.e, String(code || '').replace(/\D/g, '')));
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  const id = clientIdFor(p.e);
  return { id, email: p.e, cookie: pack({ e: p.e, id, exp: Date.now() + CLIENT_DAYS * 864e5, via: 'code', at: Date.now() }) };
}

/* Codes are ALSO kept on the server per email (hash only, last 3, 13 min), so a login works even when the browser
   dropped the short-lived c9_lv cookie (privacy settings, Gmail/Instagram in-app browser, another tab, www vs no-www),
   and an older code still works after "send a new code". 6 wrong tries for one email burns all its codes. */
type Pending = { h: string; exp: number };
const codesKey = (e: string) => 'c9:logincodes:' + clientIdFor(e);
const failKey = (e: string) => 'c9:loginfail:' + clientIdFor(e);
export async function rememberLoginCode(email: string, code: string) {
  const e = cleanEmail(email), now = Date.now();
  const list = ((await getJSON<Pending[]>(codesKey(e)).catch(() => null)) || []).filter((x) => x.exp > now);
  list.push({ h: codeHash(e, code), exp: now + LOGIN_MINUTES * 60e3 });
  await setJSON(codesKey(e), list.slice(-3), LOGIN_MINUTES * 60).catch(() => {});
  await redis(['DEL', failKey(e)]).catch(() => {});
}
export type LoginResult = { ok: true; client: Client & { cookie: string } } | { ok: false; why: 'wrong' | 'expired' | 'locked' | 'no_email' };
export async function verifyLoginCode(pending: string | undefined, emailIn: string, code: string): Promise<LoginResult> {
  const digits = String(code || '').replace(/\D/g, '');
  const viaCookie = finishLogin(pending, digits);
  const fromCookie = (() => { try { const v = String(pending || ''); return JSON.parse(Buffer.from(v.split('.')[0], 'base64url').toString()).e || ''; } catch { return ''; } })();
  const e = cleanEmail(emailIn || fromCookie);
  const usedKey = 'c9:loginused:' + codeHash(e || viaCookie?.email || '', digits);
  if (viaCookie && (!emailIn || cleanEmail(emailIn) === viaCookie.email)) {
    const fresh = await redis(['SET', usedKey, '1', 'NX', 'EX', LOGIN_MINUTES * 60]).catch(() => 'OK');   // each code works once
    if (fresh) { await redis(['DEL', codesKey(viaCookie.email)]).catch(() => {}); return { ok: true, client: viaCookie }; }
    return { ok: false, why: 'expired' };
  }
  if (!e) return { ok: false, why: 'no_email' };
  const fails = Number(await redis(['GET', failKey(e)]).catch(() => 0)) || 0;
  if (fails >= 6) return { ok: false, why: 'locked' };
  const all = (await getJSON<Pending[]>(codesKey(e)).catch(() => null)) || [];
  const got = Buffer.from(codeHash(e, digits)), now = Date.now();
  const hit = all.find((x) => { const w = Buffer.from(x.h); return w.length === got.length && timingSafeEqual(w, got); });
  if (hit && hit.exp > now) {
    await redis(['SET', usedKey, '1', 'EX', LOGIN_MINUTES * 60]).catch(() => {});
    await redis(['DEL', codesKey(e)]).catch(() => {}); await redis(['DEL', failKey(e)]).catch(() => {});
    const s = sessionFor(e, 'code'); return { ok: true, client: s };
  }
  if (hit) return { ok: false, why: 'expired' };
  const n = Number(await redis(['INCR', failKey(e)]).catch(() => 1)) || 1;
  if (n === 1) await redis(['EXPIRE', failKey(e), LOGIN_MINUTES * 60]).catch(() => {});
  if (n >= 6) { await redis(['DEL', codesKey(e)]).catch(() => {}); return { ok: false, why: 'locked' }; }
  return { ok: false, why: all.some((x) => x.exp > now) ? 'wrong' : 'expired' };
}
/** A logged-in session for an email (after a correct password). */
export function sessionFor(email: string, via: 'password' | 'code' = 'password'): Client & { cookie: string } {
  const e = cleanEmail(email), id = clientIdFor(e);
  return { id, email: e, cookie: pack({ e, id, exp: Date.now() + CLIENT_DAYS * 864e5, via, at: Date.now() }) };
}
/** How and when this browser logged in (older sessions carry neither). */
export function sessionInfo(req: NextRequest): { via: string | null; at: number } {
  const p = unpack(req.cookies.get(CLIENT_COOKIE)?.value);
  return { via: p?.via || null, at: Number(p?.at) || 0 };
}
/** Who's logged in on this request (or null). */
export function clientFrom(req: NextRequest): Client | null {
  const p = unpack(req.cookies.get(CLIENT_COOKIE)?.value);
  return p && p.id && p.e ? { id: p.id, email: p.e } : null;
}
export const cookieOpts = (maxAgeSec: number) => ({ httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const, path: '/', maxAge: maxAgeSec });

/** Remember the client (for the admin list). */
export async function touchClient(c: Client, extra: Record<string, string> = {}) {
  const now = new Date().toISOString();
  await redis(['SADD', 'c9:clients', c.id]);
  const first = await redis(['HGET', 'c9:client:' + c.id, 'firstSeen']);
  await redis(['HSET', 'c9:client:' + c.id, 'email', c.email, 'lastSeen', now, ...(first ? [] : ['firstSeen', now]), ...Object.entries(extra).flat()]);
}

/* ---------- email ---------- */
export async function sendMail(to: string | string[], subject: string, html: string, replyTo?: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY, from = process.env.C9_MAIL_FROM;
  if (!apiKey || !from) { console.warn('[c9] RESEND_API_KEY / C9_MAIL_FROM missing — email not sent:', subject); return false; }
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: Array.isArray(to) ? to : [to], subject, html, reply_to: replyTo || process.env.C9_REPLY_TO || 'code9.fit@proton.me' }),
  }).catch(() => null);
  return !!r && r.ok;
}
export const mailShell = (eyebrow: string, body: string) => `<div style="font-family:Arial,sans-serif;color:#13201C;max-width:520px;line-height:1.5">
<p style="font-family:Manrope,'Helvetica Neue',Arial,sans-serif;font-weight:800;font-size:20px;letter-spacing:.01em;color:#13201C;margin:0 0 10px">CODE<span style="color:#B8915A">9</span> FITNESS</p>
<p style="letter-spacing:.2em;font-size:12px;color:#94703F;text-transform:uppercase;margin:0 0 12px">${eyebrow}</p>${body}
<p style="font-size:12px;color:#6B6A62;margin-top:24px">© Michael Moller - Code9Fitness</p></div>`;
export async function sendLoginEmail(email: string, code: string) {
  return sendMail(email, `${code} is your Code9 login code`, mailShell('log in',
    `<p>Your login code:</p><p style="font-size:32px;font-weight:700;letter-spacing:.2em;margin:8px 0">${code}</p><p>It works for ${LOGIN_MINUTES} minutes. Didn't ask for this? You can ignore this email.</p>`));
}

/* ---------- brakes: per email (shared store) and per IP (this instance) ---------- */
export async function loginSendTooMany(email: string): Promise<boolean> {
  const k = 'c9:rl:login:' + clientIdFor(email);
  const n = await redis(['INCR', k]); if (n === 1) await redis(['EXPIRE', k, LOGIN_MINUTES * 60]);
  return n > 5;
}
const wrong = new Map<string, { n: number; until: number }>();
export function wrongLogin(ip: string): boolean {
  const t = wrong.get(ip);
  if (!t || t.until < Date.now()) { wrong.set(ip, { n: 1, until: Date.now() + LOGIN_MINUTES * 60e3 }); return false; }
  t.n++; return t.n > 5;
}
export const loginBlocked = (ip: string) => { const t = wrong.get(ip); return !!t && t.until > Date.now() && t.n >= 5; };
