// POST /api/c9/checkin?program=<id>   (multipart/form-data, field "file": the filled-in program PDF)
// Upgrade import: a client who trained this program One-Time (PDF) and moves to Subscription / Premium imports the
// filled-in PDF once, so their logged sessions carry over to the online tracker. (Online clients log on the site —
// there's no recurring PDF check-in any more.) Returns the sessions in the tracker's format + a summary for the AI coach. Nothing is guessed: only the
// fillable fields of the Code9 PDF are read.
import { NextRequest, NextResponse } from 'next/server';
import { adminFrom, programPlan, ONE_TIME_ONLY } from '../../../../lib/c9-auth';
import { PROGRAMS } from '../../../../c9-programs';
import { readCheckinPdf, onPdfCheckin } from '../../../../lib/c9-checkin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const MAX = 20 * 1024 * 1024;
const json = (b: unknown, status = 200) => NextResponse.json(b, { status, headers: { 'Cache-Control': 'private, no-store' } });

export async function POST(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('program') || '';
  const load = PROGRAMS[id];
  if (!load) return json({ error: 'Unknown program.' }, 404);
  const admin = (await adminFrom(req));
  if (ONE_TIME_ONLY.has(id)) return json({ error: 'The 4-week Starters are self-guided One-Time programs, so there are no check-ins.' }, 403);
  if (!admin && (await programPlan(req, id)) !== 'online') return json({ error: 'Importing a PDF log is for Subscription and Premium members who upgraded from One-Time.' }, 403);

  const form = await req.formData().catch(() => null);
  const file = form?.get('file');
  if (!file || typeof file === 'string') return json({ error: 'Choose your filled-in PDF first.' }, 400);
  if (file.size > MAX) return json({ error: 'That file is too big (max 20 MB).' }, 413);
  if (file.type && file.type !== 'application/pdf') return json({ error: 'Upload the PDF version of your program.' }, 415);

  const program = (await load()).default as Parameters<typeof readCheckinPdf>[1];
  const res = await readCheckinPdf(new Uint8Array(await file.arrayBuffer()), program);
  if ('error' in res) return json(res, 422);
  if (!res.sessions.length) return json({ error: 'No logged sessions found in this PDF yet. Tick your sets and fill in the dates, then upload it again.' }, 422);
  await onPdfCheckin(admin || null, res);
  return json(res);
}
