// Code9 · client management for the admin dashboard.
//   Profile   : name (shown to the client + printed on their PDF), private coach note (admin only), paused flag
//   Free weeks: add online weeks to a program grant, or extra weeks to a Subscription's paid-until date
//   Messages  : notes from the coach that the client sees on their account page and inside the program
//   History   : every admin action on a client, newest first (who, what, when)
//   Remove    : cancels a live Mollie subscription, deletes the person's data (incl. intake, consents, coach picks); orders stay (bookkeeping, 7 years)
import 'server-only';
import { randomBytes } from 'node:crypto';
import { redis, getJSON, setJSON, hgetall } from './c9-store';
import { grants, grant, getSub, saveSub, addDays, Grant } from './c9-entitlements';
import { cancelSubscription } from './c9-mollie';

const cKey = (id: string) => 'c9:client:' + id;
const msgKey = (id: string) => 'c9:msgs:' + id;
const auditKey = (id: string) => 'c9:audit:' + id;
const MAX_MSGS = 40, MAX_AUDIT = 120;

export type Msg = { id: string; at: string; text: string; program: string | null; by: string };
export type Audit = { at: string; by: string; what: string };

export const cleanText = (s: unknown, max: number) => String(s ?? '').replace(/\r/g, '').trim().slice(0, max);

/* ---------- profile ---------- */
export async function profile(id: string) {
  const h = await hgetall(cKey(id));
  return { id, email: h.email || '', name: h.name || '', note: h.note || '', paused: h.paused === '1', pausedNote: h.pausedNote || '',
    firstSeen: h.firstSeen || null, lastSeen: h.lastSeen || null, lastActive: h.lastActive || null, addedBy: h.addedBy || null };
}
export async function setProfile(id: string, p: { name?: string; note?: string }) {
  const f: string[] = [];
  if (p.name !== undefined) f.push('name', cleanText(p.name, 60));
  if (p.note !== undefined) f.push('note', cleanText(p.note, 2000));
  if (f.length) await redis(['HSET', cKey(id), ...f]);
}
export async function setPaused(id: string, paused: boolean, note = '') {
  await redis(['HSET', cKey(id), 'paused', paused ? '1' : '0', 'pausedNote', paused ? cleanText(note, 300) : '']);
}

/* ---------- history ---------- */
export async function audit(id: string, by: string, what: string) {
  const list = (await getJSON<Audit[]>(auditKey(id))) || [];
  list.unshift({ at: new Date().toISOString(), by, what: cleanText(what, 300) });
  await setJSON(auditKey(id), list.slice(0, MAX_AUDIT));
}
export const history = async (id: string) => (await getJSON<Audit[]>(auditKey(id))) || [];

/* ---------- messages the client sees ---------- */
export const messages = async (id: string) => (await getJSON<Msg[]>(msgKey(id))) || [];
export async function addMessage(id: string, text: string, program: string | null, by: string): Promise<Msg> {
  const m: Msg = { id: randomBytes(6).toString('hex'), at: new Date().toISOString(), text: cleanText(text, 1500), program: program || null, by };
  const list = await messages(id); list.unshift(m);
  await setJSON(msgKey(id), list.slice(0, MAX_MSGS));
  return m;
}
export async function removeMessage(id: string, msgId: string) {
  await setJSON(msgKey(id), (await messages(id)).filter((m) => m.id !== msgId));
}
/** What the client sees: newest first; inside a program only that program's notes + general ones. */
export async function clientMessages(id: string, program?: string) {
  return (await messages(id)).filter((m) => !program || !m.program || m.program === program).slice(0, program ? 5 : 20)
    .map((m) => ({ id: m.id, at: m.at, text: m.text, program: m.program }));
}

/* ---------- free weeks ---------- */
/** Adds online weeks to a program the client has, or opens one they don't have as a free trial.
 *  Premium stays Premium. One-Time becomes online for those weeks and is still theirs self-guided afterwards.
 *  A trial (program they never bought) simply ends when the weeks run out. */
export async function addProgramWeeks(id: string, program: string, weeks: number): Promise<Grant> {
  const g = (await grants(id))[program];
  const now = Date.now();
  const from = g?.until && new Date(g.until).getTime() > now ? g.until : new Date(now).toISOString();
  const until = addDays(from, weeks * 7);
  const next: Grant = g && g.kind === 'premium'
    ? { ...g, until, free: (g.free || 0) + weeks }
    : { kind: 'manual', plan: 'online', at: g?.at || new Date(now).toISOString(), until, free: (g?.free || 0) + weeks, ...(g ? (g.trial ? { trial: true } : {}) : { trial: true }) };
  await grant(id, program, next);
  return next;
}
/** Moves the online end date of a program (e.g. to correct a mistake). Past or empty date = online access ends now. */
export async function setProgramUntil(id: string, program: string, until: string | null) {
  const g = (await grants(id))[program]; if (!g) return null;
  const t = until ? new Date(until) : null;
  const next: Grant = { ...g, until: t && !isNaN(t.getTime()) ? t.toISOString() : new Date().toISOString() };
  await grant(id, program, next); return next;
}
/** Extra weeks on a Subscription: the next Mollie payment still runs on its own date (change that in Mollie),
 *  but access lasts longer — useful as a gift after a cancel, or to cover a missed month. */
export async function addSubWeeks(id: string, weeks: number) {
  const s = await getSub(id); if (!s) return null;
  const from = s.paidUntil && new Date(s.paidUntil).getTime() > Date.now() ? s.paidUntil : new Date().toISOString();
  const next = { ...s, paidUntil: addDays(from, weeks * 7), status: s.status === 'pending' || s.status === 'failed' ? 'canceled' as const : s.status };
  await saveSub(id, next); return next;
}

/* ---------- remove a client ---------- */
export async function removeClient(id: string): Promise<{ ok: boolean; error?: string; canceledSub?: boolean }> {
  const s = await getSub(id); let canceledSub = false;
  if (s && s.status === 'active' && s.customerId && s.subscriptionId) {
    try { await cancelSubscription(s.customerId, s.subscriptionId); canceledSub = true; }
    catch { return { ok: false, error: 'Could not cancel the Mollie subscription — nothing was deleted. Cancel it in Mollie first, then try again.' }; }
  }
  const progs: string[] = Array.from(new Set([...(((await redis(['SMEMBERS', 'c9:logprograms:' + id])) || []) as string[]), ...Object.keys(await grants(id))]));
  const reps: string[] = (await redis(['SMEMBERS', 'c9:reports:' + id])) || [];
  const keys = [cKey(id), 'c9:ent:' + id, 'c9:sub:' + id, 'c9:logprograms:' + id, 'c9:reports:' + id, msgKey(id), auditKey(id),
    'c9:intake:' + id, 'c9:consent:' + id, 'c9:coaching:' + id, 'c9:bodyscan:' + id, 'c9:chat:' + id, 'c9:coachnotes:' + id,
    ...progs.flatMap((p) => [`c9:log:${id}:${p}`, `c9:focus:${id}:${p}`, `c9:focusdone:${id}:${p}`, `c9:fuel:${id}:${p}`]),
    ...reps.map((k) => { const [p, b] = k.split(':'); return `c9:report:${id}:${p}:${b}`; })];
  for (const k of keys) await redis(['DEL', k]);
  await redis(['SREM', 'c9:clients', id]);
  // orders (c9:orders:<id> → c9:order:*) are kept: they are the bookkeeping record of what was paid.
  return { ok: true, canceledSub };
}
