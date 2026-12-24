// Code9 · client passwords. Stored only as scrypt hashes (same format as the admin password: scrypt$<salt>$<hash>),
// in c9:client:<id> → pw, pwSetAt. The 6-digit email code stays the way to prove a new email and to reset a password.
import 'server-only';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { redis } from './c9-store';
import { clientIdFor, cleanEmail } from './c9-client';

export const PW_MIN = 10;
const COMMON = new Set(['password12', 'password123', '1234567890', 'qwertyuiop', 'code9fitness', 'welcome123', 'letmein123', 'iloveyou12', 'abcdefghij', 'fitness123']);
const DUMMY = 'scrypt$' + Buffer.alloc(16).toString('base64url') + '$' + Buffer.alloc(64).toString('base64url');

export function hashPassword(pw: string): string {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString('base64url')}$${scryptSync(pw, salt, 64).toString('base64url')}`;
}
function matches(pw: string, stored: string): boolean {
  const [algo, salt, hash] = stored.split('$');
  if (algo !== 'scrypt' || !salt || !hash) return false;
  const got = scryptSync(pw, Buffer.from(salt, 'base64url'), 64), want = Buffer.from(hash, 'base64url');
  return got.length === want.length && timingSafeEqual(got, want);
}
/** null = fine, otherwise the reason in plain words. */
export function passwordProblem(pw: unknown, email: string): string | null {
  const p = String(pw ?? '');
  if (p.length < PW_MIN) return `Use at least ${PW_MIN} characters.`;
  if (p.length > 200) return 'That password is too long.';
  if (/^(.)\1+$/.test(p) || COMMON.has(p.toLowerCase())) return 'That password is too easy to guess.';
  const local = cleanEmail(email).split('@')[0];
  if (p.toLowerCase() === cleanEmail(email) || (local.length >= 4 && p.toLowerCase() === local)) return 'Don’t use your email as your password.';
  return null;
}
export async function hasPassword(id: string): Promise<boolean> { return !!(await redis(['HGET', 'c9:client:' + id, 'pw'])); }
export async function setPassword(id: string, pw: string) {
  await redis(['HSET', 'c9:client:' + id, 'pw', hashPassword(pw), 'pwSetAt', new Date().toISOString()]);
}
/** Max 10 wrong passwords per account per 15 minutes (on top of the per-IP limit). */
export async function pwLocked(email: string): Promise<boolean> {
  return Number((await redis(['GET', 'c9:rl:pw:' + clientIdFor(email)])) || 0) >= 10;
}
async function pwFailed(email: string) {
  const k = 'c9:rl:pw:' + clientIdFor(email);
  const n = await redis(['INCR', k]); if (n === 1) await redis(['EXPIRE', k, 15 * 60]);
}
/** True when the email has a password and it matches. Same work and timing either way, so it never reveals which emails exist. */
export async function checkPassword(email: string, pw: string): Promise<boolean> {
  const stored = (await redis(['HGET', 'c9:client:' + clientIdFor(email), 'pw'])) as string | null;
  const ok = matches(String(pw || ''), stored || DUMMY) && !!stored;
  if (!ok) await pwFailed(email);
  else await redis(['DEL', 'c9:rl:pw:' + clientIdFor(email)]);
  return ok;
}
