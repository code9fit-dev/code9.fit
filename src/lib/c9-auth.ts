// Code9 · admin login + program access (server only).
// Settings (Vercel → Project → Settings → Environment Variables, or .env.local):
//   C9_ADMIN_EMAIL          code9.fit@proton.me            (comma-separate to add more admins later)
//   C9_ADMIN_PASSWORD_HASH  scrypt$<salt>$<hash>            (make it with: node scripts/c9-hash-password.mjs "your password")
//   C9_SESSION_SECRET       a long random string (32+ characters)
import 'server-only';
import { createHmac, scryptSync, timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { clientFrom } from './c9-client';
import { planFor } from './c9-entitlements';
import { findProgram } from './c9-catalogue';

export const ADMIN_COOKIE = 'c9_admin';
export const SESSION_HOURS = 12;

const admins = () => (process.env.C9_ADMIN_EMAIL || 'code9.fit@proton.me').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
function secret(): string {
  const s = process.env.C9_SESSION_SECRET || '';
  if (s.length < 32) throw new Error('C9_SESSION_SECRET is missing or shorter than 32 characters');
  return s;
}
const b64 = (b: Buffer | string) => Buffer.from(b).toString('base64url');
const sign = (data: string) => createHmac('sha256', secret()).update(data).digest('base64url');
function same(a: string, b: string): boolean {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Checks email + password against the server settings. Never reveals which one was wrong. */
export function checkAdmin(email: string, password: string): boolean {
  const okEmail = admins().includes(String(email || '').trim().toLowerCase());
  const stored = process.env.C9_ADMIN_PASSWORD_HASH || '';
  const [algo, salt, hash] = stored.split('$');
  let okPass = false;
  if (algo === 'scrypt' && salt && hash) {
    const got = scryptSync(String(password || ''), Buffer.from(salt, 'base64url'), 64).toString('base64url');
    okPass = same(got, hash);
  } else if (!stored && process.env.C9_ADMIN_PASSWORD) {
    okPass = same(String(password || ''), process.env.C9_ADMIN_PASSWORD); // fallback; prefer the hash
  }
  return okEmail && okPass;
}

export function makeSession(email: string): string {
  const body = b64(JSON.stringify({ e: email.trim().toLowerCase(), exp: Date.now() + SESSION_HOURS * 3600e3 }));
  return `${body}.${sign(body)}`;
}

/** Returns the admin email if the request carries a valid admin session, otherwise null. */
export function adminFrom(req: NextRequest): string | null {
  const v = req.cookies.get(ADMIN_COOKIE)?.value;
  if (!v || !v.includes('.')) return null;
  const [body, sig] = v.split('.');
  try {
    if (!same(sig, sign(body))) return null;
    const p = JSON.parse(Buffer.from(body, 'base64url').toString());
    if (!p.exp || p.exp < Date.now() || !admins().includes(p.e)) return null;
    return p.e;
  } catch {
    return null;
  }
}

/** The 4-week Starters are One-Time programs only: no Subscription/Premium, no AI or human check-ins. */
export const ONE_TIME_ONLY = new Set(['machine-starter', 'bodyweight-starter']);

/**
 * Which plan this visitor has for this program:
 *   'online'  — active Subscription (coaching stack) or Premium: full program online + AI coach + coach check-ins
 *   'onetime' — bought this program One-Time (or Premium ended): full program online and as a PDF, self-guided
 *   null      — not logged in / not bought (the page shows its 1-day preview)
 * Login = email + 6-digit code (c9-client.ts); purchases come from Mollie (c9-mollie.ts) or admin grants.
 */
export async function programPlan(req: NextRequest, programId: string): Promise<'online' | 'onetime' | null> {
  const c = clientFrom(req);
  if (!c) return null;
  const p = findProgram(programId);
  if (!p) return null;
  return planFor(c.id, programId, ONE_TIME_ONLY.has(programId), p.weeks);
}

/** Any access at all (online or One-Time). */
export async function hasProgramAccess(req: NextRequest, programId: string): Promise<boolean> {
  return (await programPlan(req, programId)) !== null;
}

/**
 * PDF download (personal copy, name + copyright on every page) — One-Time and Starter buyers only.
 * Subscription and Premium stay online ("we track with you"): every set is logged on the site, offline included,
 * so the AI coach and the coach see it straight away. They get no PDF.
 * Connect getUser to your login for the client's name.
 */
export async function pdfLicense(req: NextRequest, programId: string): Promise<{ name: string } | null> {
  const plan = await programPlan(req, programId);
  if (plan !== 'onetime' && !(plan && ONE_TIME_ONLY.has(programId))) return null;
  const c = clientFrom(req);
  return { name: c ? c.email : 'Code9 client' };   // the buyer's email goes on every page of their copy
}

// Simple brute-force brake: 5 failed logins per IP per 15 minutes (per server instance).
const tries = new Map<string, { n: number; until: number }>();
export function tooMany(ip: string): boolean {
  const t = tries.get(ip);
  return !!t && t.n >= 5 && t.until > Date.now();
}
export function failed(ip: string) {
  const t = tries.get(ip);
  if (!t || t.until < Date.now()) tries.set(ip, { n: 1, until: Date.now() + 15 * 60e3 });
  else t.n++;
}
export function cleared(ip: string) { tries.delete(ip); }
