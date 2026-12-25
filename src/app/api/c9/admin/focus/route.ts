// Coach-only Focus Sessions — Premium clients only (admin only — clients never see this list).
//   GET  ?client=c9_…                → per online program: the system's recommendation, what's assigned, what's done, the library
//   GET  ?client=c9_…&ai=1           → same, plus a short Claude note on the best pick (uses ANTHROPIC_API_KEY)
//   POST { client, program, week, day, focus, level, note?, force? }   → assign (checked for rest; force = override)
//   POST { client, program, week, day, remove: true }                  → remove
import { NextRequest, NextResponse } from 'next/server';
import { adminFrom } from '../../../../../lib/c9-auth';
import { redis } from '../../../../../lib/c9-store';
import { grants } from '../../../../../lib/c9-entitlements';
import { recommend, assignments, doneList, assign, unassign, FOCUSES } from '../../../../../lib/c9-focus';
import { claude, clientContext } from '../../../../../lib/c9-coaching';
import { findProgram } from '../../../../../lib/c9-catalogue';

export const dynamic = 'force-dynamic';
const no = (e: string, s = 400) => NextResponse.json({ error: e }, { status: s });

async function onlinePrograms(id: string): Promise<string[]> {   // Premium only — focus sessions are Michael's call
  const g = await grants(id), now = Date.now();
  return Object.entries(g).filter(([, x]) => x.kind === 'premium' && x.until && new Date(x.until).getTime() > now).map(([p]) => p).filter((p) => findProgram(p));
}

export async function GET(req: NextRequest) {
  if (!(await adminFrom(req))) return no('admin only', 401);
  const id = req.nextUrl.searchParams.get('client') || ''; if (!id) return no('client missing');
  const progs = await onlinePrograms(id), out = [];
  for (const p of progs) {
    const rec = await recommend(id, p);
    let ai: string | null = null;
    if (req.nextUrl.searchParams.get('ai') === '1' && !rec.hold) {
      ai = await claude(`You help Michael, the Code9 coach, pick ONE focus session for a client. The rule-based system already checked recovery and found the days.
Pick the best of its top 3 (or say "none this week" if the notes suggest rest), in max 60 words: which focus, which day, and why — referring to the client's notes. Plain text.`,
        `System output:\n${JSON.stringify(rec.picks.slice(0, 3))}\n\nClient training:\n${await clientContext(id, p, 10)}`, 200);
    }
    out.push({ programId: p, program: findProgram(p)?.name, recommendation: rec, ai, assigned: await assignments(id, p), done: await doneList(id, p) });
  }
  return NextResponse.json({ client: id, programs: out, library: FOCUSES.map((f) => ({ id: f.id, name: f.name, why: f.why, minutes: Object.fromEntries(Object.entries(f.levels).map(([k, v]) => [k, v.min])) })) },
    { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req: NextRequest) {
  const by = (await adminFrom(req)); if (!by) return no('admin only', 401);
  const b = await req.json().catch(() => ({} as any));
  const client = String(b.client || ''), program = String(b.program || ''), week = Number(b.week), day = Number(b.day);
  if (!/^c9_[a-f0-9]+$/.test(client) || !findProgram(program) || !(week >= 1 && week <= 10) || !(day >= 1 && day <= 7)) return no('Client, program, week or day not valid.');
  if (b.remove) return NextResponse.json(await unassign(client, program, week, day));
  if (!(await onlinePrograms(client)).includes(program)) return no('Focus sessions are a Premium feature — this client has no active Premium plan for this program.');
  const r = await assign(client, program, { week, day, focus: String(b.focus || ''), level: Number(b.level), mode: 'rest', note: b.note, force: !!b.force }, by);
  return NextResponse.json(r, { status: r.ok ? 200 : 409 });
}
