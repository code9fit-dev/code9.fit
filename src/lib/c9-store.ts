// Code9 · storage (Upstash Redis over REST) — clients, purchases, subscriptions, session logs, reports.
// Uses KV_REST_API_URL / KV_REST_API_TOKEN (added by Vercel's Upstash integration) or UPSTASH_REDIS_REST_URL / _TOKEN.
// Without them (local testing only) everything is kept in memory and lost on restart.
import 'server-only';

type Cmd = (string | number)[];
const env = () => ({
  url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN,
});
export const storeReady = () => { const e = env(); return !!(e.url && e.token); };

/* ---------- in-memory fallback (local tests) ---------- */
const g = globalThis as unknown as { __c9mem?: Map<string, any> };
const M: Map<string, any> = g.__c9mem || (g.__c9mem = new Map());
function memCmd(c: Cmd): any {
  const [op, k, ...a] = c.map(String); const O = op.toUpperCase();
  const h = () => { if (!(M.get(k) instanceof Map)) M.set(k, new Map()); return M.get(k) as Map<string, string>; };
  const s = () => { if (!(M.get(k) instanceof Set)) M.set(k, new Set()); return M.get(k) as Set<string>; };
  switch (O) {
    case 'GET': return typeof M.get(k) === 'string' ? M.get(k) : null;
    case 'SET': { const nx = a.map((x) => x.toUpperCase()).includes('NX'); if (nx && M.has(k)) return null; M.set(k, a[0]); return 'OK'; }
    case 'DEL': return M.delete(k) ? 1 : 0;
    case 'EXISTS': return M.has(k) ? 1 : 0;
    case 'INCR': { const n = Number(M.get(k) || 0) + 1; M.set(k, String(n)); return n; }
    case 'EXPIRE': return 1;
    case 'HSET': { const m = h(); for (let i = 0; i < a.length; i += 2) m.set(a[i], a[i + 1]); return 1; }
    case 'HGET': return (M.get(k) instanceof Map ? (M.get(k) as Map<string, string>).get(a[0]) : null) ?? null;
    case 'HGETALL': { const m = M.get(k); return m instanceof Map ? [...m.entries()].flat() : []; }
    case 'HDEL': { const m = M.get(k); let n = 0; if (m instanceof Map) a.forEach((f) => { if (m.delete(f)) n++; }); return n; }
    case 'HLEN': { const m = M.get(k); return m instanceof Map ? m.size : 0; }
    case 'SCARD': { const st = M.get(k); return st instanceof Set ? st.size : 0; }
    case 'SISMEMBER': { const st = M.get(k); return st instanceof Set && st.has(a[0]) ? 1 : 0; }
    case 'SADD': { const st = s(); a.forEach((x) => st.add(x)); return 1; }
    case 'SREM': { const st = M.get(k); let n = 0; if (st instanceof Set) a.forEach((x) => { if (st.delete(x)) n++; }); return n; }
    case 'SMEMBERS': { const st = M.get(k); return st instanceof Set ? [...st] : []; }
    default: throw new Error('mem: unsupported ' + O);
  }
}

export async function redis(cmd: Cmd): Promise<any> {
  const { url, token } = env();
  if (!url || !token) return memCmd(cmd);
  const r = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(cmd), cache: 'no-store' });
  if (!r.ok) throw new Error('Code9 store unavailable (' + r.status + ')');
  return (await r.json()).result;
}

export async function getJSON<T = any>(key: string): Promise<T | null> {
  const v = await redis(['GET', key]); if (!v) return null;
  try { return JSON.parse(v) as T; } catch { return null; }
}
export async function setJSON(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
  await redis(ttlSeconds ? ['SET', key, JSON.stringify(value), 'EX', ttlSeconds] : ['SET', key, JSON.stringify(value)]);
}
/** Sets a key only if it doesn't exist yet. True = this call won (use as a one-time lock). */
export async function once(key: string, ttlSeconds = 60 * 60 * 24 * 400): Promise<boolean> {
  return (await redis(['SET', key, '1', 'NX', 'EX', ttlSeconds])) === 'OK';
}
export async function hgetall(key: string): Promise<Record<string, string>> {
  const arr: string[] = (await redis(['HGETALL', key])) || [];
  const o: Record<string, string> = {}; for (let i = 0; i < arr.length; i += 2) o[arr[i]] = arr[i + 1]; return o;
}
