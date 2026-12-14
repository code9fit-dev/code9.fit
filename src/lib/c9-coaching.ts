// Code9 · "we track with you": session logs per client, week 3/6/9 coach reports (written by Claude), AI coach replies.
// Settings: ANTHROPIC_API_KEY (the key your chat already uses) · C9_AI_MODEL (optional, default below)
//           C9_AI_DAILY_LIMIT (optional, AI replies per client per day, default 30)
import 'server-only';
import { redis, setJSON, getJSON, once, hgetall } from './c9-store';
import { type Client, sendMail, mailShell } from './c9-client';
import { findProgram } from './c9-catalogue';
import { markDone, focusSummary } from './c9-focus';
import { isPremium } from './c9-entitlements';

const MODEL = () => process.env.C9_AI_MODEL || 'claude-sonnet-5-5';
const admin = () => (process.env.C9_ADMIN_EMAIL || 'code9.fit@proton.me').split(',')[0].trim();
const logKey = (id: string, p: string) => `c9:log:${id}:${p}`;
const repKey = (id: string, p: string, b: number) => `c9:report:${id}:${p}:${b}`;
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

/* ---------- Claude ---------- */
export async function claude(system: string, user: string, maxTokens = 700): Promise<string | null> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  const r = await fetch(process.env.C9_ANTHROPIC_API || 'https://api.anthropic.com/v1/messages', {
    method: 'POST', headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL(), max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] }),
  }).catch(() => null);
  if (!r || !r.ok) { console.warn('[c9] Claude call failed', r?.status, await r?.text().catch(() => '')); return null; }
  const j = await r.json();
  return (j.content || []).filter((b: any) => b.type === 'text').map((b: any) => b.text).join('\n').trim() || null;
}
async function aiAllowed(clientId: string): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10), k = `c9:rl:ai:${clientId}:${day}`;
  const n = await redis(['INCR', k]); if (n === 1) await redis(['EXPIRE', k, 90000]);
  return n <= Number(process.env.C9_AI_DAILY_LIMIT || 30);
}

/* ---------- incoming events from the program pages (webhookUrl) ---------- */
export async function storeEvent(c: Client, ev: any, origin: string): Promise<{ ok: boolean; note?: string }> {
  const programId = String(ev?.programId || ''); const type = String(ev?.type || '');
  if (!findProgram(programId)) return { ok: false, note: 'unknown program' };
  const eventId = String(ev?.eventId || `${type}-${ev?.week}-${ev?.day}-${ev?.completedAt || ev?.sentAt || Date.now()}`).slice(0, 80);
  const now = new Date().toISOString();
  await redis(['SADD', 'c9:clients', c.id]);
  await redis(['HSET', 'c9:client:' + c.id, 'email', c.email, 'lastActive', now, 'lastProgram', programId]);
  if (type === 'session') {
    await redis(['HSET', logKey(c.id, programId), eventId, JSON.stringify({ ...ev, clientId: c.id, receivedAt: now })]);
    await redis(['SADD', 'c9:logprograms:' + c.id, programId]);
    return { ok: true };
  }
  if (type === 'checkin_report') {
    const block = Number(ev.block) || 0;
    if (![1, 2, 3].includes(block)) return { ok: false, note: 'bad block' };
    if (!(await once(`c9:report-lock:${c.id}:${programId}:${block}`))) return { ok: true, note: 'report already made' };
    await writeReport(c, programId, block, ev, origin);
    return { ok: true, note: 'report written' };
  }
  if (type === 'focus_done') {
    await markDone(c.id, programId, { week: ev.week, day: ev.day, focus: ev.focus, effort: ev.effort, notes: String(ev.notes || '').slice(0, 300) });
    return { ok: true };
  }
  if (type === 'fuel_check' || type === 'fuel_answer') {
    await redis(['HSET', `c9:fuel:${c.id}:${programId}`, eventId, JSON.stringify({ ...ev, receivedAt: now })]);
    return { ok: true };
  }
  return { ok: true, note: 'ignored ' + type };
}

/* ---------- week 3 / 6 / 9 coach report ---------- */
const REPORT_SYSTEM = `You are the analyst behind Code9 Fitness, writing for Michael, the human coach (not the client).
Write a concise check-in report from the block data: what the client did, how it went, and what Michael should do next.
Structure, with these exact headings: Summary · Adherence · Strength & progress · Effort & recovery · Nutrition · Client notes · Flags · Focus suggestion · Next block.
Focus suggestion: Premium clients only — if focusSystem is empty, write "Not Premium — no focus sessions." Otherwise the data includes the Focus system's coach-only suggestion (already checked for recovery). Say in 1–2 lines whether you agree, based on the client's notes, effort and adherence — or say none this block. This section is for Michael only.
Rules: max 280 words. Use the numbers in the data; never invent numbers. Plain, direct, warm-professional English.
Flags = anything that needs Michael personally (pain, injury words, very low adherence, effort constantly 9-10 or below 5, big weight changes, mood).
You do not diagnose: for pain or medical topics, flag it for Michael and suggest a GP/physio check. Output plain text, no markdown symbols.`;

async function writeReport(c: Client, programId: string, block: number, data: any, origin: string) {
  const P = findProgram(programId);
  const weeks = `${block * 3 - 2}–${block * 3}`;
  const sessions = Object.values(await hgetall(logKey(c.id, programId))).map((s) => { try { return JSON.parse(s); } catch { return null; } })
    .filter((s: any) => s && s.week >= block * 3 - 2 && s.week <= block * 3)
    .map((s: any) => ({ week: s.week, day: s.day, workout: s.workout, effort: s.effort, setsDone: s.setsDone, setsPlanned: s.setsPlanned, notes: s.notes,
      lifts: (s.exercises || []).slice(0, 10).map((e: any) => ({ name: e.name, done: (e.sets || []).filter((x: any) => x.done).length, values: (e.sets || []).map((x: any) => x.value).filter(Boolean) })) }));
  const premium = await isPremium(c.id, programId);
  const focus = !premium ? '' : block < 3 ? await focusSummary(c.id, programId).catch(() => '') : 'Block 3 ends the program: no focus sessions (test week and Reset).';
  const input = JSON.stringify({ client: c.email, program: P?.name, weeks, block, focusSystem: focus, pageReport: data, sessions }).slice(0, 24000);
  const ai = await claude(REPORT_SYSTEM, `Block ${block} (weeks ${weeks}) of ${P?.name}. Data:\n${input}`, 900);
  const t = data?.training || {};
  const fallback = `Summary: block ${block} (weeks ${weeks}) of ${P?.name}. Sessions done: ${t.done ?? sessions.length} of ${t.planned ?? '?'}. Average effort: ${t.avgEffort ?? '?'}.\n(Automatic summary: add ANTHROPIC_API_KEY for the written coach report.)`;
  const text = ai || (fallback + (focus ? '\n' + focus : ''));
  const rep = { clientId: c.id, email: c.email, programId, program: P?.name, block, weeks, text, ai: !!ai, createdAt: new Date().toISOString(), data };
  await setJSON(repKey(c.id, programId, block), rep);
  await redis(['SADD', 'c9:reports:' + c.id, `${programId}:${block}`]);
  await redis(['HSET', 'c9:client:' + c.id, 'lastReport', `${programId} · weeks ${weeks}`]);
  const base = (process.env.C9_SITE_URL || origin || 'https://code9.fit').replace(/\/+$/, '');
  await sendMail(admin(), `Code9 check-in · ${c.email} · ${P?.name} weeks ${weeks}`,
    mailShell('check-in report', `<p><b>${esc(c.email)}</b> · ${esc(P?.name)} · weeks ${weeks}</p><div style="white-space:pre-wrap;background:#F5F1EA;border-radius:10px;padding:14px">${esc(text)}</div><p><a href="${base}/code9-admin-clients.html">All clients</a></p>`));
}
export const getReport = (id: string, p: string, b: number) => getJSON(repKey(id, p, b));

/* ---------- AI coach reply (C9_CONFIG.coachUrl, e.g. the Fuel check) ---------- */
const COACH_SYSTEM = `You are the Code9 Fitness coach inside the client's training app (Code9 = 9-week programs by Michael Möller).
Reply to the client in 1–3 short sentences: warm, specific, practical, in English. Use their data; never invent numbers.
No medical diagnosis: for pain, illness, pregnancy or eating-disorder signals, say you're flagging it for Michael and suggest a GP/physio.
No supplements beyond basics (protein, creatine, electrolytes). Never shame food choices.`;
export async function coachReply(c: Client, body: any): Promise<{ reply: string | null; limited?: boolean }> {
  if (!(await aiAllowed(c.id))) return { reply: null, limited: true };
  const recent = await clientContext(c.id, String(body?.programId || ''), 5);
  const msg = `Client message/context (JSON):\n${JSON.stringify(body).slice(0, 6000)}\n\nRecent training:\n${recent}\n\nA rule-based draft reply was: "${String(body?.draftReply || '').slice(0, 400)}". Improve it.`;
  return { reply: await claude(COACH_SYSTEM, msg, 300) };
}

/* ---------- context for your own AI chat ---------- */
/** A short text summary of a client's recent training, for your chat's system prompt. */
export async function clientContext(clientId: string, programId?: string, lastN = 8): Promise<string> {
  const programs: string[] = programId ? [programId] : ((await redis(['SMEMBERS', 'c9:logprograms:' + clientId])) || []);
  const lines: string[] = [];
  for (const p of programs) {
    const all = Object.values(await hgetall(logKey(clientId, p))).map((s) => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean) as any[];
    all.sort((a, b) => (a.week - b.week) || (a.day - b.day));
    lines.push(`${findProgram(p)?.name || p}: ${all.length} sessions logged.`);
    for (const s of all.slice(-lastN)) {
      const top = (s.exercises || []).filter((e: any) => (e.sets || []).some((x: any) => x.value)).slice(0, 3)
        .map((e: any) => `${e.name} ${(e.sets || []).map((x: any) => x.value).filter(Boolean).join('/')}`).join('; ');
      lines.push(`- W${s.week}D${s.day} ${s.workout || ''}: ${s.setsDone ?? '?'}/${s.setsPlanned ?? '?'} sets, effort ${s.effort ?? '?'}${s.notes ? `, note: "${String(s.notes).slice(0, 120)}"` : ''}${top ? ` · ${top}` : ''}`);
    }
    for (const b of [3, 2, 1]) { const r: any = await getReport(clientId, p, b); if (r) { lines.push(`Latest coach report (weeks ${r.weeks}): ${String(r.text).slice(0, 600)}`); break; } }
  }
  return lines.join('\n') || 'No sessions logged yet.';
}
