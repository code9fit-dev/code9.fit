import { NextRequest, NextResponse } from 'next/server';
import { clientFrom } from '../../../../lib/c9-client';
import { programPlan } from '../../../../lib/c9-auth';
import { coachReply } from '../../../../lib/c9-coaching';

export const dynamic = 'force-dynamic';

// POST (C9_CONFIG.coachUrl) → { reply } written by Claude for online clients; the page keeps its own reply if this fails.
export async function POST(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return NextResponse.json({ reply: null }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  if ((await programPlan(req, String(body?.programId || ''))) !== 'online') return NextResponse.json({ reply: null }, { status: 403 });
  const r = await coachReply(c, body);
  return NextResponse.json(r, { headers: { 'Cache-Control': 'no-store' } });
}
