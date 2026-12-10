// Code9 · PDF check-in: read a client's filled-in gym-copy PDF and turn it into tracker sessions.
//
// The program PDFs are fillable: every set box, weight, date, effort and note has a fixed field name
// (b<block>d<day>e<exercise>w<week>s<set>, …v, …date, …rpe, …notes). So nothing is guessed or OCR'd:
// the upload is read exactly, mapped onto the program, and returned in the same shape the online tracker logs.
// The program page then merges it into the tracker and sends each session to the AI coach exactly like a
// session logged online (source: "pdf"). Works for the 9-week programs; the 4-week Starters log online.
import 'server-only';
import { PDFDocument, PDFCheckBox, PDFTextField } from 'pdf-lib';

type Ex = [string, string, number, string, string, boolean];
type Day = { type: string; title: string; ex?: Ex[] };
type Program = { id: string; weeks?: number; phases: { n: number | string; name: string; days: Day[] }[] };

export type CheckinSession = {
  week: number; day: number; phase: number | string; phaseName: string; workout: string;
  date: string | null;                     // what the client wrote, as text
  completedAt: string;                     // ISO: parsed date, else the upload time
  effort: number | null; notes: string;
  sets: Record<string, { done: boolean; val?: string }>;   // tracker keys "exerciseIndex-setIndex" (0-based)
  setsDone: number; setsPlanned: number;
  exercises: { name: string; target: string; setsDone: number; setsPlanned: number; value: string | null }[];
};
export type CheckinResult = {
  program: string; licensedTo: string | null; uploadedAt: string;
  sessions: CheckinSession[];
  weeks: number[];                          // weeks with at least one logged session
  focus: { week: number; done: boolean; ifText: string; thenText: string }[];
  benchmarks: { name: string; start: string; week9: string }[];
  summary: { sessions: number; setsDone: number; setsPlanned: number; completion: number; avgEffort: number | null; notes: number; lastWeek: number | null };
  text: string;                             // plain-text summary for the AI coach prompt / your phase review
};

const phaseOf = (w: number) => (w <= 3 ? 0 : w <= 6 ? 1 : w <= 8 ? 2 : w === 9 ? 3 : 4);
const UNIT: Record<string, string> = { reps: '', s: ' sec', min: ' min', m: ' m', done: '' };
const fmt = (e: Ex) => (e[4] === 'done' ? e[3] : (e[2] === 1 ? e[3] + UNIT[e[4]] : `${e[2]} × ${e[3]}${UNIT[e[4]]}`) + (e[5] ? ' each side' : ''));

/** "12/11", "12-11-2026", "2026-11-12", "12 nov" → ISO date (assumes day-month, Dutch style). */
function parseDate(s: string, uploaded: Date): string | null {
  const t = s.trim().toLowerCase();
  if (!t) return null;
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
  if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12)).toISOString();
  m = /^(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?$/.exec(t);
  const MON = ['jan', 'feb', 'mar', 'apr', 'ma', 'jun', 'jul', 'aug', 'sep', 'o', 'nov', 'dec'];
  let d: number, mo: number, y: number | null = null;
  if (m) { d = +m[1]; mo = +m[2] - 1; if (m[3]) y = +m[3] < 100 ? 2000 + +m[3] : +m[3]; }
  else {
    const n = /^(\d{1,2})\s*([a-z]+)/.exec(t); if (!n) return null;
    d = +n[1]; mo = MON.findIndex((p) => n[2].startsWith(p)); if (mo < 0) return null;
  }
  if (d < 1 || d > 31 || mo < 0 || mo > 11) return null;
  if (y === null) { y = uploaded.getUTCFullYear(); if (Date.UTC(y, mo, d) > uploaded.getTime() + 864e5) y -= 1; }
  return new Date(Date.UTC(y, mo, d, 12)).toISOString();
}

export async function readCheckinPdf(bytes: Uint8Array, program: Program): Promise<CheckinResult | { error: string }> {
  let doc: PDFDocument;
  try { doc = await PDFDocument.load(bytes, { updateMetadata: false }); } catch { return { error: 'This file isn’t a readable PDF.' }; }
  const keywords = (doc.getKeywords() || '') + ' ' + (doc.getSubject() || '');
  if (!keywords.includes(program.id)) return { error: 'This isn’t the Code9 PDF for this program. Upload the PDF you downloaded from this page.' };
  const licensedTo = (/Licensed to (.+)$/.exec(doc.getKeywords() || '') || /Personal copy for (.+)$/.exec(doc.getSubject() || '') || [])[1]?.trim() || null;

  const F: Record<string, string | boolean> = {};
  for (const f of doc.getForm().getFields()) {
    const n = f.getName();
    if (f instanceof PDFCheckBox) F[n] = f.isChecked();
    else if (f instanceof PDFTextField) F[n] = (f.getText() || '').trim();
  }
  if (!Object.keys(F).some((k) => /^b\dd\d+e\d+w\d+s\d+$/.test(k)))
    return { error: 'PDF check-ins work for the 9-week programs. Log the 4-week Starters online.' };

  const now = new Date(), sessions: CheckinSession[] = [];
  const NW = Math.min(program.weeks || 9, 9);
  for (let w = 1; w <= NW; w++) {
    const b = phaseOf(w), ph = program.phases[b];
    ph.days.forEach((day, di) => {
      if (day.type === 'rest' || !day.ex) return;
      const d = di + 1, pre = `b${b}d${d}`;
      const date = String(F[`${pre}w${w}date`] || ''), rpe = String(F[`${pre}w${w}rpe`] || F[`${pre}w${w}eff`] || '');
      const sets: CheckinSession['sets'] = {}; let done = 0, planned = 0, any = !!date || !!rpe;
      const exercises = day.ex.map((e, i) => {
        const val = String(F[`${pre}e${i + 1}w${w}v`] || '') || null; let exDone = 0;
        for (let j = 0; j < e[2]; j++) {
          const ticked = F[`${pre}e${i + 1}w${w}s${j + 1}`] === true;
          planned++; if (ticked) { done++; exDone++; sets[`${i}-${j}`] = val ? { done: true, val } : { done: true }; }
        }
        if (val || exDone) any = true;
        return { name: e[0], target: fmt(e), setsDone: exDone, setsPlanned: e[2], value: val };
      });
      if (!any) return;
      const eff = parseFloat(rpe.replace(',', '.'));
      sessions.push({ week: w, day: d, phase: ph.n, phaseName: ph.name.replace(/&amp;/g, '&'), workout: day.title.replace(/&amp;/g, '&'),
        date: date || null, completedAt: parseDate(date, now) || now.toISOString(),
        effort: isFinite(eff) && eff >= 1 && eff <= 10 ? eff : null,
        // notes are one box per day per block; attach them to the last logged week of that block
        notes: '', sets, setsDone: done, setsPlanned: planned, exercises });
    });
  }
  // notes: b<block>d<day>notes → the latest logged session of that block/day
  for (const k of Object.keys(F)) {
    const m = /^b(\d)d(\d+)notes$/.exec(k); const txt = String(F[k] || '');
    if (!m || !txt) continue;
    const s = sessions.filter((x) => phaseOf(x.week) === +m[1] && x.day === +m[2]).pop();
    if (s) s.notes = txt.slice(0, 2000);
  }
  const focus = Array.from({ length: 10 }, (_, i) => i + 1)
    .map((w) => ({ week: w, done: F[`focus_w${w}_done`] === true, ifText: String(F[`focus_w${w}_if`] || ''), thenText: String(F[`focus_w${w}_then`] || '') }))
    .filter((f) => f.done || f.ifText || f.thenText);
  const bms = program.phases[3]?.days.flatMap((d) => (d.ex || []).filter((e) => e[0].startsWith('Benchmark'))) || [];
  const benchmarks = bms.map((e, i) => ({ name: e[0].replace('Benchmark · ', ''), start: String(F[`bench${i + 1}w1`] || ''), week9: String(F[`bench${i + 1}w9`] || '') }))
    .filter((x) => x.start || x.week9);

  const setsDone = sessions.reduce((a, s) => a + s.setsDone, 0), setsPlanned = sessions.reduce((a, s) => a + s.setsPlanned, 0);
  const effs = sessions.map((s) => s.effort).filter((x): x is number => x !== null);
  const weeks = [...new Set(sessions.map((s) => s.week))].sort((a, b) => a - b);
  const summary = { sessions: sessions.length, setsDone, setsPlanned, completion: setsPlanned ? Math.round((100 * setsDone) / setsPlanned) : 0,
    avgEffort: effs.length ? Math.round((10 * effs.reduce((a, b) => a + b, 0)) / effs.length) / 10 : null,
    notes: sessions.filter((s) => s.notes).length, lastWeek: weeks.length ? weeks[weeks.length - 1] : null };

  const lines = [`Code9 PDF check-in · ${program.id}${licensedTo ? ' · ' + licensedTo : ''} · uploaded ${now.toISOString().slice(0, 10)}`,
    `Weeks logged: ${weeks.join(', ') || 'none'} · ${summary.sessions} sessions · ${setsDone}/${setsPlanned} sets (${summary.completion}%) · average effort ${summary.avgEffort ?? 'n/a'}`];
  for (const s of sessions) {
    lines.push(`Week ${s.week} · Day ${s.day} · ${s.workout}${s.date ? ' · ' + s.date : ''}${s.effort !== null ? ' · effort ' + s.effort : ''} · ${s.setsDone}/${s.setsPlanned} sets`);
    for (const e of s.exercises) if (e.setsDone || e.value) lines.push(`  - ${e.name}: ${e.setsDone}/${e.setsPlanned} sets${e.value ? ' · ' + e.value : ''} (target ${e.target})`);
    if (s.notes) lines.push(`  Notes: ${s.notes}`);
  }
  for (const b of benchmarks) lines.push(`Benchmark ${b.name}: start ${b.start || '–'} · week 9 ${b.week9 || '–'}`);
  return { program: program.id, licensedTo, uploadedAt: now.toISOString(), sessions, weeks, focus, benchmarks, summary, text: lines.join('\n') };
}

/**
 * Hand the check-in to your systems. Connect this to:
 *   - your database (store `result` against the client + program, e.g. table `pdf_checkins`)
 *   - your AI coach (send `result.text` with the client's profile — same as an online phase report)
 *   - your trainer dashboard (Premium: show it in the week 3 / 6 / 9 review)
 * The program page ALSO merges the sessions into the online tracker and emits each one as a normal
 * "session" event (webhookUrl / dataLayer), so anything already listening to online sessions gets these too.
 */
export async function onPdfCheckin(_clientKey: string | null, _result: CheckinResult): Promise<void> {
  if (process.env.C9_CHECKIN_WEBHOOK) {
    await fetch(process.env.C9_CHECKIN_WEBHOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'pdf_checkin', client: _clientKey, ..._result }) }).catch(() => {});
  }
}
