// Code9 · promotions & discount codes, made by the admin (Admin → Clients → Promotions).
//   kind 'steps'   → N Fibonacci steps down the price ladder (€144 → €89 → €55 → €34 → €21 → €13), the Code9 way
//   kind 'percent' → % off ·  kind 'amount' → € off
// Rules: Premium never below €89 · nothing below €1 (use "Give program" for free access) · one use per client ·
// optional: only some plans / programs, one client's email (personal code), max uses, start/end date,
// Subscription: discount on the first month only, or on every month.
// Stored: c9:promo:<CODE> (JSON) · c9:promos (set of codes) · c9:promo-used:<CODE> (set of client ids who paid with it)
import 'server-only';
import { redis, getJSON, setJSON } from './c9-store';
import type { CartLine, C9Tier } from './c9-pricing';
import { isStudentCode } from './c9-student';

export type Promo = {
  code: string; label: string; kind: 'steps' | 'percent' | 'amount'; value: number;
  tiers: Exclude<C9Tier, 'free'>[]; programs: string[]; forEmail: string | null;
  maxUses: number | null; startsAt: string | null; endsAt: string | null;
  subscription: 'once' | 'every'; active: boolean; note: string; createdAt: string; by: string;
};
const FIB = [1300, 2100, 3400, 5500, 8900, 14400, 23300];
const PREMIUM_FLOOR = 8900, MIN_CENTS = 100;
const key = (c: string) => 'c9:promo:' + c, usedKey = (c: string) => 'c9:promo-used:' + c;
export const cleanCode = (c: unknown) => String(c || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 24);

export async function getPromo(code: string): Promise<Promo | null> { const c = cleanCode(code); return c ? getJSON<Promo>(key(c)) : null; }
export async function listPromos(): Promise<(Promo & { uses: number })[]> {
  const codes: string[] = (await redis(['SMEMBERS', 'c9:promos'])) || [];
  const out = [];
  for (const c of codes) { const p = await getJSON<Promo>(key(c)); if (p) out.push({ ...p, uses: Number(await redis(['SCARD', usedKey(c)])) || 0 }); }
  return out.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export async function savePromo(p: Promo) { await setJSON(key(p.code), p); await redis(['SADD', 'c9:promos', p.code]); }
export async function deletePromo(code: string) { const c = cleanCode(code); await redis(['DEL', key(c)]); await redis(['SREM', 'c9:promos', c]); }

/** Validates what the admin typed. */
export function buildPromo(b: any, by: string): Promo | { error: string } {
  const code = cleanCode(b.code);
  if (code.length < 4) return { error: 'Code: at least 4 letters or numbers.' };
  if (isStudentCode(code)) return { error: 'That code is the student code. Pick another.' };
  const kind = b.kind === 'percent' || b.kind === 'amount' ? b.kind : 'steps';
  const value = Number(b.value);
  if (kind === 'steps' && !(value >= 1 && value <= 3)) return { error: 'Fibonacci steps: 1 to 3.' };
  if (kind === 'percent' && !(value >= 1 && value <= 90)) return { error: 'Percentage: 1 to 90.' };
  if (kind === 'amount' && !(value >= 1 && value <= 200)) return { error: 'Amount: €1 to €200.' };
  const tiers = (Array.isArray(b.tiers) ? b.tiers : []).filter((t: string) => ['one-time', 'subscription', 'premium'].includes(t));
  if (!tiers.length) return { error: 'Pick at least one plan the code works on.' };
  const forEmail = b.forEmail ? String(b.forEmail).trim().toLowerCase() : null;
  if (forEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(forEmail)) return { error: 'Personal code: that email doesn’t look right.' };
  const date = (d: unknown) => { if (!d) return null; const x = new Date(String(d)); return isNaN(x.getTime()) ? null : x.toISOString(); };
  const maxUses = b.maxUses ? Math.max(1, Math.round(Number(b.maxUses))) : null;
  return { code, kind, value: kind === 'amount' ? Math.round(value * 100) / 100 : Math.round(value), tiers,
    programs: (Array.isArray(b.programs) ? b.programs : []).map(String).slice(0, 60), forEmail, maxUses,
    startsAt: date(b.startsAt), endsAt: b.endsAt ? date(String(b.endsAt).length === 10 ? b.endsAt + 'T23:59:59Z' : b.endsAt) : null,
    subscription: b.subscription === 'every' ? 'every' : 'once', active: b.active !== false,
    label: String(b.label || '').trim().slice(0, 60) || defaultLabel(kind, value), note: String(b.note || '').slice(0, 300),
    createdAt: new Date().toISOString(), by };
}
function defaultLabel(kind: string, v: number) { return kind === 'steps' ? (v === 1 ? 'Golden discount' : `${v} steps down`) : kind === 'percent' ? `${v}% off` : `€${v} off`; }

/** The price after the promo (never below the floors). */
export function discounted(line: CartLine, p: Pick<Promo, 'kind' | 'value'>): number {
  const floor = line.tier === 'premium' ? PREMIUM_FLOOR : MIN_CENTS;
  let c = line.cents;
  if (p.kind === 'steps') { for (let i = 0; i < p.value; i++) { const k = FIB.indexOf(c); if (k > 0) c = FIB[k - 1]; } }
  else if (p.kind === 'percent') c = Math.round(c * (100 - p.value) / 100);
  else c = c - Math.round(p.value * 100);
  return Math.max(floor, Math.min(line.cents, c));
}

export type PromoCheck = { ok: true; line: CartLine; promo: Promo } | { ok: false; status: string; message: string };
/** Checks a code for this cart line and client; returns the discounted line. */
export async function checkPromo(raw: string, line: CartLine, client: { id: string; email: string } | null): Promise<PromoCheck> {
  const p = await getPromo(raw);
  const no = (status: string, message: string): PromoCheck => ({ ok: false, status, message });
  if (!p || !p.active) return no('invalid', 'That code isn’t valid.');
  const now = Date.now();
  if (p.startsAt && new Date(p.startsAt).getTime() > now) return no('not_yet', 'That code isn’t active yet.');
  if (p.endsAt && new Date(p.endsAt).getTime() < now) return no('expired', 'That code has expired.');
  if (line.billing === 'free') return no('no_change', 'Free is already free.');
  if (!p.tiers.includes(line.tier as Promo['tiers'][number])) return no('wrong_plan', `This code works on ${p.tiers.map((t) => t === 'one-time' ? 'One-Time' : t[0].toUpperCase() + t.slice(1)).join(' and ')} only.`);
  if (p.programs.length && (!line.programId || !p.programs.includes(line.programId))) return no('wrong_program', 'This code is for a different program.');
  if (p.forEmail) {
    if (!client) return no('login', 'This is a personal code. Log in first to use it.');
    if (client.email.toLowerCase() !== p.forEmail) return no('not_for_you', 'This code belongs to another account.');
  }
  if (client && (await redis(['SISMEMBER', usedKey(p.code), client.id])) === 1) return no('used', 'You’ve already used this code.');
  if (p.maxUses && (Number(await redis(['SCARD', usedKey(p.code)])) || 0) >= p.maxUses) return no('used_up', 'This code has been fully used.');
  const cents = discounted(line, p);
  if (cents >= line.cents) return no('no_change', line.tier === 'premium' ? 'Premium is already at its lowest price (€89).' : 'This code doesn’t lower this price.');
  return { ok: true, promo: p, line: { ...line, listCents: line.cents, cents, discount: { code: p.code, label: p.label + (line.billing === 'monthly' ? (p.subscription === 'once' ? ' · first month' : ' · every month') : '') } } };
}
/** After a paid order: count the use (one per client). */
export async function redeemPromo(code: string, clientId: string) { await redis(['SADD', usedKey(cleanCode(code)), clientId]); }
