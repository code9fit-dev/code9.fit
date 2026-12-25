// Code9 · admin login + program access (server only).
// Settings (Vercel → Project → Settings → Environment Variables, or .env.local):
//   C9_ADMIN_EMAIL          code9.fit@proton.me            (the OWNER. Add other admins from Admin → Clients → Admin team, not here)
//   C9_ADMIN_PASSWORD_HASH  scrypt$<salt>$<hash>            (make it with: node scripts/c9-hash-password.mjs "your password")
//   C9_SESSION_SECRET       a long random string (32+ characters)
import 'server-only';
import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { clientFrom } from './c9-client';
import { planFor } from './c9-entitlements';
import { redis, getJSON, setJSON } from './c9-store';
import { findProgram } from './c9-catalogue';

export const ADMIN_COOKIE = 'c9_admin';
export const SESSION_HOURS = 12;

// Owner(s) = C9_ADMIN_EMAIL with C9_ADMIN_PASSWORD_HASH (Vercel only). Only an owner can add or remove admins.
// Admins the owner adds live in c9:admin:<email> with their OWN scrypt password (set from an invite link).
// Removing one deletes that record, and every request re-checks it, so access ends at once.
const owners = () => (process.env.C9_ADMIN_EMAIL || 'code9.fit@proton.me').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
export const isOwner = (email: string | null | undefined) => !!email && owners().includes(String(email).trim().toLowerCase());
export const ownerEmails = () => owners();
export type AdminRecord = { email: string; name: string; hash?: string; invite?: { token: string; exp: number } | null; addedBy: string; addedAt: string; lastLogin?: string };
const adminKey = (e: string) => 'c9:admin:' + String(e || '').trim().toLowerCase();
export const getAdminRecord = (email: string) => getJSON<AdminRecord>(adminKey(email));
export async function saveAdminRecord(a: AdminRecord) { await setJSON(adminKey(a.email), a); await redis(['SADD', 'c9:admins', a.email]); }
export async function deleteAdminRecord(email: string) { const e = String(email).trim().toLowerCase(); await redis(['DEL', adminKey(e)]); await redis(['SREM', 'c9:admins', e]); }
export async function listAdminRecords(): Promise<AdminRecord[]> {
  const ids = ((await redis(['SMEMBERS', 'c9:admins'])) as string[] | null) || [];
  return (await Promise.all(ids.map(getAdminRecord))).filter(Boolean) as AdminRecord[];
}
export const tokenHash = (t: string) => createHash('sha256').update('c9admininvite:' + t).digest('base64url');
export function newInvite(): { token: string; stored: { token: string; exp: number } } {
  const token = randomBytes(24).toString('base64url');
  return { token, stored: { token: tokenHash(token), exp: Date.now() + 72 * 3600e3 } };
}
export function hashAdminPassword(pw: string): string {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString('base64url')}$${scryptSync(pw, salt, 64).toString('base64url')}`;
}
function secret(): string {
  const s = process.env.C9_SESSION_SECRET || '';
  if (s.length < 32) throw new Error('C9_SESSION_SECRET is missing or shorter than 32 characters');
  return s;
}
const b64 = (b: Buffer | string) => Buffer.from(b).toString('base64url');
const sign = (data: string) => createHmac('sha256', secret()).update('admin:' + data).digest('base64url');   // 'admin:' — no other signed token can pass as an admin session
function same(a: string, b: string): boolean {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
const DUMMY = 'scrypt$' + Buffer.alloc(16).toString('base64url') + '$' + Buffer.alloc(64).toString('base64url');
function scryptOk(password: string, stored: string): boolean {
  const [algo, salt, hash] = (stored || DUMMY).split('$');
  if (algo !== 'scrypt' || !salt || !hash) return false;
  const got = scryptSync(String(password || ''), Buffer.from(salt, 'base64url'), 64).toString('base64url');
  return same(got, hash) && !!stored;
}

/** Checks email + password: owners against the Vercel settings, added admins against their own hash. Never reveals which part was wrong. */
export async function checkAdmin(email: string, password: string): Promise<boolean> {
  const e = String(email || '').trim().toLowerCase();
  if (isOwner(e)) {
    const stored = process.env.C9_ADMIN_PASSWORD_HASH || '';
    if (stored) return scryptOk(password, stored);
    if (process.env.C9_ADMIN_PASSWORD) return same(String(password || ''), process.env.C9_ADMIN_PASSWORD); // fallback; prefer the hash
    return false;
  }
  const rec = e ? await getAdminRecord(e).catch(() => null) : null;
  const ok = scryptOk(password, rec?.hash || '');          // same work whether or not the admin exists
  if (ok && rec) { rec.lastLogin = new Date().toISOString(); await saveAdminRecord(rec).catch(() => {}); }
  return ok;
}

export function makeSession(email: string): string {
  const body = b64(JSON.stringify({ e: email.trim().toLowerCase(), exp: Date.now() + SESSION_HOURS * 3600e3 }));
  return `${body}.${sign(body)}`;
}

/** Returns the admin email if the request carries a valid admin session, otherwise null. */
export async function adminFrom(req: NextRequest): Promise<string | null> {
  const v = req.cookies.get(ADMIN_COOKIE)?.value;
  if (!v || !v.includes('.')) return null;
  const [body, sig] = v.split('.');
  try {
    if (!same(sig, sign(body))) return null;
    const p = JSON.parse(Buffer.from(body, 'base64url').toString());
    if (!p.exp || p.exp < Date.now()) return null;
    if (isOwner(p.e)) return p.e;
    const rec = await getAdminRecord(p.e);                 // an added admin: still on the team, with a password set?
    return rec && rec.hash ? p.e : null;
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
  if (!c) return { name: 'Code9 client' };
  const n = await redis(['HGET', 'c9:client:' + c.id, 'name']).catch(() => null);
  return { name: n ? `${n} · ${c.email}` : c.email };   // the buyer's name + email go on every page of their copy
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
