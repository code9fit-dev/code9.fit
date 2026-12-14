// Code9 · Focus Sessions — coach-only.
// The system reads a client's logs, notes and reports, picks a focus (posterior chain, glutes, core, shoulders, arms,
// engine, mobility) and finds an upcoming day where it fits WITHOUT stealing recovery. Michael (the coach) decides and
// assigns it; the client only ever sees the sessions he assigned, on that day, as "Coach's focus".
// Online plans only (Subscription / Premium). Never in week 9 (tests) or week 10 (Reset).
import 'server-only';
import { redis, hgetall } from './c9-store';
import { PROGRAMS } from '../c9-programs';
import { findProgram } from './c9-catalogue';
import LIB from '../c9-focus/library.json';
import GROUPS from '../c9-focus/exercise-groups.json';
import LEVELS from '../c9-focus/program-levels.json';

export type Ex = [string, string, number, string, string, boolean, string];
export type Focus = { id: string; name: string; groups: string[]; why: string; signals: string; levels: Record<string, { min: number; ex: Ex[] }> };
export type Slot = { week: number; day: number; mode: 'rest' | 'addon'; reason: string };
export type Assignment = { week: number; day: number; focus: string; level: number; mode: 'rest' | 'addon'; note?: string; assignedAt: string; by?: string };

export const FOCUSES = (LIB as unknown as { focuses: Focus[] }).focuses;
export const focusById = (id: string) => FOCUSES.find((f) => f.id === id);
const G = GROUPS as unknown as Record<string, string[]>;
const LV = LEVELS as unknown as Record<string, { level: number; series: string }>;
const asgKey = (c: string, p: string) => `c9:focus:${c}:${p}`;
const doneKey = (c: string, p: string) => `c9:focusdone:${c}:${p}`;
const logKey = (c: string, p: string) => `c9:log:${c}:${p}`;

/* ---------- what a day trains ---------- */
const FALLBACK: [RegExp, string][] = [[/run|row|bike|ski|sprint|interval|walk|shuffle|hop|bound|jump|burpee|sled/i, 'cond'], [/squat|lunge|leg press|step/i, 'quad'],
  [/deadlift|swing|hinge/i, 'hinge'], [/thrust|bridge|glute|kickback|abduct/i, 'glute'], [/curl/i, 'bi'], [/tricep|pushdown|skull/i, 'tri'],
  [/press|push|bench|dip/i, 'push_h'], [/row|pull/i, 'pull_h'], [/plank|crunch|raise|twist|toss|chop|core/i, 'core']];
function groupsOf(name: string): string[] {
  if (G[name]) return G[name];
  if (/warm|cool|stretch|mobility|benchmark|foam|breath/i.test(name)) return [];
  const f = FALLBACK.find(([re]) => re.test(name)); return f ? [f[1]] : [];
}
type Day = { type: string; short?: string; title?: string; ex?: any[] };
type Program = { id: string; phases: { days: Day[] }[] };
const phaseOf = (w: number) => (w <= 3 ? 0 : w <= 6 ? 1 : w <= 8 ? 2 : w === 9 ? 3 : 4);
export const dayAt = (P: Program, w: number, d: number): Day | undefined => P.phases[phaseOf(w)]?.days[d - 1];
/** sets per muscle group on one day (main groups count fully, secondary groups half) */
export function load(day?: Day): Record<string, number> {
  const out: Record<string, number> = {};
  if (!day || day.type === 'rest') return out;
  for (const e of day.ex || []) {
    const gs = groupsOf(String(e[0])), sets = e[4] === 'min' ? Math.min(6, Math.round(Number(String(e[3]).split(/[–-]/).pop()) / 5) || 2) : Number(e[2]) || 1;
    gs.forEach((g, i) => { out[g] = (out[g] || 0) + (i ? sets / 2 : sets); });
  }
  return out;
}
const total = (l: Record<string, number>) => Object.values(l).reduce((a, b) => a + b, 0);
const LEGS = ['quad', 'hinge', 'glute', 'ham'];

/** Can focus F go on week w / day d? Returns the mode and why — or null with the reason it can't. */
export function checkSlot(P: Program, f: Focus, w: number, d: number, A: Assignment[] = []): { ok: boolean; mode?: 'rest' | 'addon'; reason: string } {
  const extra = (ww: number, dd: number) => { const o: Record<string, number> = {};
    A.filter((a) => a.week === ww && a.day === dd).forEach((a) => (focusById(a.focus)?.groups || []).forEach((g) => { o[g] = (o[g] || 0) + 6; })); return o; };
  const plus = (a: Record<string, number>, b: Record<string, number>) => { const o = { ...a }; for (const k in b) o[k] = (o[k] || 0) + b[k]; return o; };
  if (w >= 9) return { ok: false, reason: 'Week 9 is test week and week 10 is the Reset — no extra sessions.' };
  const today = dayAt(P, w, d); if (!today) return { ok: false, reason: 'No such day.' };
  const prev = d > 1 ? dayAt(P, w, d - 1) : w > 1 ? dayAt(P, w - 1, 7) : undefined;
  const next = d < 7 ? dayAt(P, w, d + 1) : dayAt(P, w + 1, 1);
  const pw = d > 1 ? w : w - 1, pd = d > 1 ? d - 1 : 7, nw = d < 7 ? w : w + 1, nd = d < 7 ? d + 1 : 1;
  const lp = plus(load(prev), extra(pw, pd)), ln = plus(load(next), extra(nw, nd)), lt = plus(load(today), extra(w, d));
  const hits = (l: Record<string, number>) => f.groups.reduce((s, g) => s + (l[g] || 0), 0);
  const mobility = f.groups.length === 0;
  if (!mobility) {
    if (hits(lp) >= 4) return { ok: false, reason: `The day before already trains ${f.name.replace('&amp;', '&')} hard — those muscles are still recovering.` };
    if (hits(ln) >= 4) return { ok: false, reason: `The next day trains ${f.name.replace('&amp;', '&')} hard — the focus would take away from it.` };
    if (['posterior', 'glutes', 'engine'].includes(f.id) && LEGS.reduce((s, g) => s + (ln[g] || 0), 0) >= 10) return { ok: false, reason: 'A heavy leg day follows — keep the legs fresh for it.' };
  }
  if (today.type === 'rest') {
    const week = Array.from({ length: 7 }, (_, i) => dayAt(P, w, i + 1)), rests = week.filter((x) => x?.type === 'rest').length;
    if (!mobility && rests < 2) return { ok: false, reason: 'This week has only one rest day — it stays a full rest day.' };
    if (!mobility && d === 7 && rests <= 2) return { ok: false, reason: 'The last rest day of the week stays free.' };
    return { ok: true, mode: 'rest', reason: mobility ? 'Rest day — mobility helps recovery.' : `Rest day, with no ${f.name.replace('&amp;', '&')} work the day before or after.` };
  }
  if (!mobility && hits(lt) > 0) return { ok: false, reason: 'Today already trains these muscles.' };
  if (!mobility && total(lt) > 24) return { ok: false, reason: 'Today is already a big session.' };
  return { ok: true, mode: 'addon', reason: mobility ? 'Short add-on after the session.' : `Add-on after today’s session — it trains different muscles (${f.name.replace('&amp;', '&')} is fresh).` };
}

/* ---------- reading the client ---------- */
const PAIN = /pain|hurt|injur|tweak|pull(?:ed)? a|strain|sprain|swollen|sharp|numb|tingl|physio|doctor/i;
const SERIES_DEFAULT: Record<string, string[]> = { lb: ['arms', 'shoulders'], bd: ['arms', 'shoulders', 'posterior'], pk: ['glutes', 'posterior'], ftf: ['engine', 'core'],
  hyb: ['mobility', 'posterior', 'core'], s40: ['mobility', 'core', 'posterior'], es: ['core', 'mobility'], st: ['core', 'mobility'] };

async function sessions(clientId: string, programId: string) {
  return Object.values(await hgetall(logKey(clientId, programId))).map((s) => { try { return JSON.parse(s); } catch { return null; } })
    .filter(Boolean).sort((a: any, b: any) => (a.week - b.week) || (a.day - b.day)) as any[];
}
export async function assignments(clientId: string, programId: string): Promise<Assignment[]> {
  return Object.values(await hgetall(asgKey(clientId, programId))).map((s) => { try { return JSON.parse(s); } catch { return null; } })
    .filter(Boolean).sort((a: any, b: any) => (a.week - b.week) || (a.day - b.day)) as Assignment[];
}
export async function doneList(clientId: string, programId: string): Promise<string[]> { return Object.keys(await hgetall(doneKey(clientId, programId))); }

export type Recommendation = {
  programId: string; program?: string; level: number; position: { week: number; day: number } | null;
  hold: string | null; flags: string[]; signals: Record<string, string[]>;
  picks: { focus: string; name: string; level: number; minutes: number; score: number; reasons: string[]; slot: Slot | null; blocked: string[] }[];
};

export async function recommend(clientId: string, programId: string, reportText = ''): Promise<Recommendation> {
  const load_ = PROGRAMS[programId]; const P = load_ ? ((await load_()).default as Program) : null;
  const meta = LV[programId] || { level: 2, series: '' };
  const level = Math.max(1, Math.min(3, meta.level >= 4 ? 3 : meta.level));
  const rec: Recommendation = { programId, program: findProgram(programId)?.name, level, position: null, hold: null, flags: [], signals: {}, picks: [] };
  if (!P) { rec.hold = 'Unknown program.'; return rec; }
  const S = await sessions(clientId, programId), A = await assignments(clientId, programId);
  const last = S[S.length - 1];
  rec.position = last ? { week: last.week, day: last.day } : { week: 1, day: 0 };
  // recent window: last 3 weeks of logs
  const lw = last ? last.week : 1, recent = S.filter((s) => s.week >= lw - 2);
  const text = recent.map((s) => String(s.notes || '')).join(' \n ') + ' \n ' + reportText;
  const efforts = recent.map((s) => Number(s.effort)).filter((x) => x > 0), avgEff = efforts.length ? efforts.reduce((a, b) => a + b, 0) / efforts.length : 0;
  const planned = recent.reduce((a, s) => a + (Number(s.setsPlanned) || 0), 0), done = recent.reduce((a, s) => a + (Number(s.setsDone) || 0), 0);
  const painNotes = recent.filter((s) => PAIN.test(String(s.notes || ''))).map((s) => `W${s.week}D${s.day}: “${String(s.notes).slice(0, 120)}”`);
  if (painNotes.length) rec.flags.push('Pain or injury words in the notes — check in personally first. Only Mobility is suggested.', ...painNotes);
  if (lw >= 9) rec.hold = 'Weeks 9–10: test week and Reset — no focus sessions.';
  else if (S.length < 2) rec.hold = 'Not enough sessions logged yet (need 2+). Let the client settle into the plan first.';
  else if (avgEff >= 8.6) rec.hold = `Average effort is ${avgEff.toFixed(1)}/10 over the last weeks — recovery comes first, no extra work.`;
  else if (planned > 0 && done / planned < 0.7) rec.hold = `Only ${Math.round((done / planned) * 100)}% of planned sets done lately — help them finish the plan before adding to it.`;
  const thisWeek = A.filter((a) => a.week === lw || a.week === lw + 1);
  if (!rec.hold && thisWeek.length >= (level >= 3 ? 2 : 1)) rec.hold = `Already ${thisWeek.length} focus session(s) assigned for this week or next — enough for now.`;
  // score every focus
  const defaults = SERIES_DEFAULT[meta.series] || ['core', 'mobility'];
  const start = last ? { w: last.week, d: last.day } : { w: 1, d: 0 };
  for (const f of FOCUSES) {
    const reasons: string[] = []; let score = 0;
    const hits = [...new Set((text.match(new RegExp(f.signals, 'gi')) || []).map((x) => x.toLowerCase()))];
    if (hits.length) { score += 3 * Math.min(3, hits.length); reasons.push(`Client notes mention: ${hits.slice(0, 4).join(', ')}`); rec.signals[f.id] = hits; }
    const di = defaults.indexOf(f.id); if (di >= 0) { score += 2 - di * 0.5; reasons.push(`Useful extra for ${rec.program}`); }
    if (avgEff >= 8 && f.id === 'mobility') { score += 2; reasons.push(`High effort lately (${avgEff.toFixed(1)}/10) — mobility helps recovery`); }
    const recentSame = A.filter((a) => a.focus === f.id && a.week >= lw - 1).length; if (recentSame) { score -= 2 * recentSame; reasons.push('Assigned recently — vary it'); }
    if (painNotes.length && f.id !== 'mobility') score -= 99;
    // find the first good day in the next 10 days
    let slot: Slot | null = null; const blocked: string[] = [];
    for (let k = 1; k <= 10 && !slot; k++) {
      let w = start.w, d = start.d + k; while (d > 7) { d -= 7; w++; }
      if (w >= 9) break;
      if (A.some((a) => a.week === w && a.day === d)) continue;
      const c = checkSlot(P, f, w, d, A);
      if (c.ok) slot = { week: w, day: d, mode: c.mode!, reason: c.reason }; else if (blocked.length < 3) blocked.push(`W${w}D${d}: ${c.reason}`);
    }
    if (!slot) score -= 5;
    const lvl = f.levels[String(level)];
    rec.picks.push({ focus: f.id, name: f.name, level, minutes: lvl.min, score: Math.round(score * 10) / 10, reasons, slot, blocked });
  }
  rec.picks.sort((a, b) => b.score - a.score);
  rec.picks = rec.picks.filter((p) => p.score > -50);
  return rec;
}

/* ---------- coach actions ---------- */
export async function assign(clientId: string, programId: string, a: Omit<Assignment, 'assignedAt'> & { force?: boolean }, by: string) {
  const f = focusById(a.focus); const load_ = PROGRAMS[programId];
  if (!f || !load_) return { ok: false, error: 'Unknown focus or program.' };
  const P = (await load_()).default as Program, check = checkSlot(P, f, a.week, a.day, (await assignments(clientId, programId)).filter((x) => !(x.week === a.week && x.day === a.day)));
  if (!check.ok && !a.force) return { ok: false, error: check.reason, canForce: a.week < 9 };
  const level = Math.max(1, Math.min(3, Number(a.level) || 1));
  const rec: Assignment = { week: a.week, day: a.day, focus: f.id, level, mode: check.mode || (dayAt(P, a.week, a.day)?.type === 'rest' ? 'rest' : 'addon'), note: String(a.note || '').slice(0, 300), assignedAt: new Date().toISOString(), by };
  await redis(['HSET', asgKey(clientId, programId), `w${a.week}-d${a.day}`, JSON.stringify(rec)]);
  return { ok: true, assignment: rec, warning: check.ok ? undefined : `Assigned anyway: ${check.reason}` };
}
export async function unassign(clientId: string, programId: string, week: number, day: number) {
  await redis(['HDEL', asgKey(clientId, programId), `w${week}-d${day}`]); return { ok: true };
}
export async function markDone(clientId: string, programId: string, ev: any) {
  await redis(['HSET', doneKey(clientId, programId), `w${Number(ev.week)}-d${Number(ev.day)}`, JSON.stringify({ ...ev, receivedAt: new Date().toISOString() })]);
}

/** What the client's program page gets: only the sessions the coach assigned, ready to show. */
export async function clientFocus(clientId: string, programId: string) {
  const A = await assignments(clientId, programId), done = new Set(await doneList(clientId, programId));
  return A.map((a) => { const f = focusById(a.focus); if (!f) return null; const L = f.levels[String(a.level)] || f.levels['1'];
    return { week: a.week, day: a.day, title: f.name, why: f.why, minutes: L.min, mode: a.mode, note: a.note || '', ex: L.ex, done: done.has(`w${a.week}-d${a.day}`) }; })
    .filter(Boolean);
}

/** One line per program for the AI coach report (coach-facing only). */
export async function focusSummary(clientId: string, programId: string, reportText = ''): Promise<string> {
  const r = await recommend(clientId, programId, reportText);
  if (r.hold) return `Focus system: hold — ${r.hold}${r.flags.length ? ' Flags: ' + r.flags[0] : ''}`;
  const top = r.picks.slice(0, 2).map((p) => `${p.name.replace('&amp;', '&')} (level ${p.level}, ~${p.minutes} min${p.slot ? `, week ${p.slot.week} day ${p.slot.day} as ${p.slot.mode === 'rest' ? 'a rest-day session' : 'an add-on'}` : ', no safe day found'}; ${p.reasons.join('; ')})`);
  return `Focus system suggestion: ${top.join(' · or ')}${r.flags.length ? '. Flags: ' + r.flags[0] : ''}`;
}
