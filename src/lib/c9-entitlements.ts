// Code9 · who bought what.
//   One-Time / Starter : that program, self-guided, forever (+ PDF)
//   Premium            : that program online with the coach for 9 weeks + Reset (70 days), then it stays theirs self-guided
//   Subscription       : every 9-week program online while the subscription is paid (cancel = access until the paid month ends)
import 'server-only';
import { redis, getJSON, setJSON, hgetall } from './c9-store';

export const PREMIUM_ONLINE_DAYS = 70;   // 9 weeks + the Reset week
export const SUB_GRACE_DAYS = 3;         // a late SEPA collection doesn't lock anyone out

export type Grant = { kind: 'onetime' | 'premium' | 'manual'; plan?: 'online' | 'onetime'; at: string; until?: string; ref?: string;
  free?: number;     // free weeks added by the coach
  trial?: boolean;   // opened by the coach for a program they never bought: access ends with the weeks
};
export type Sub = {
  status: 'pending' | 'active' | 'canceled' | 'failed';
  coaches: number; program?: string | null;
  customerId?: string; subscriptionId?: string; mandateId?: string;
  paidUntil?: string; startedAt?: string; canceledAt?: string; cents?: number;
};

const entKey = (id: string) => 'c9:ent:' + id;
const subKey = (id: string) => 'c9:sub:' + id;

export async function grant(clientId: string, programId: string, g: Grant) {
  await redis(['HSET', entKey(clientId), programId, JSON.stringify(g)]);
}
export async function revoke(clientId: string, programId: string) {
  await redis(['HDEL', entKey(clientId), programId]);
}
export async function grants(clientId: string): Promise<Record<string, Grant>> {
  const raw = await hgetall(entKey(clientId)); const o: Record<string, Grant> = {};
  for (const [k, v] of Object.entries(raw)) { try { o[k] = JSON.parse(v); } catch { /* skip */ } }
  return o;
}
export const getSub = (clientId: string) => getJSON<Sub>(subKey(clientId));
export const saveSub = (clientId: string, s: Sub) => setJSON(subKey(clientId), s);
export const subActive = (s: Sub | null) => !!s && !!s.paidUntil && new Date(s.paidUntil).getTime() + SUB_GRACE_DAYS * 864e5 > Date.now() && (s.status === 'active' || s.status === 'canceled');

export const addDays = (d: Date | string, n: number) => new Date(new Date(d).getTime() + n * 864e5).toISOString();
export function addMonth(d: Date | string): string { const x = new Date(d); x.setUTCMonth(x.getUTCMonth() + 1); return x.toISOString(); }

/** The plan this client has for this program: 'online' | 'onetime' | null. */
/** Paused by the coach (e.g. a chargeback or a break): no program access until resumed. */
export async function isPaused(clientId: string): Promise<boolean> { return (await redis(['HGET', 'c9:client:' + clientId, 'paused'])) === '1'; }

export async function planFor(clientId: string, programId: string, oneTimeOnly: boolean, weeks: number): Promise<'online' | 'onetime' | null> {
  if (await isPaused(clientId)) return null;
  const g = (await grants(clientId))[programId];
  if (!oneTimeOnly && weeks >= 9) {
    if (subActive(await getSub(clientId))) return 'online';
    if (g && (g.kind === 'premium' || (g.kind === 'manual' && g.plan === 'online')) && g.until && new Date(g.until).getTime() > Date.now()) return 'online';
  }
  if (g && !g.trial) return 'onetime';
  return null;
}

/** Premium (Michael's personal coaching) for this program — the only plan that gets coach-picked focus sessions. */
export async function isPremium(clientId: string, programId: string): Promise<boolean> {
  if (await isPaused(clientId)) return false;
  const g = (await grants(clientId))[programId];
  return !!(g && g.kind === 'premium' && g.until && new Date(g.until).getTime() > Date.now());
}

/* ---------- Premium OG 33 counter ---------- */
export async function premiumCount(): Promise<number> { return Number((await redis(['GET', 'c9:premium-sold'])) || 0); }
export async function premiumIncrement(): Promise<number> { return Number(await redis(['INCR', 'c9:premium-sold'])); }
