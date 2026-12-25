import { NextRequest, NextResponse } from 'next/server';
import { clientFrom } from '../../../../lib/c9-client';
import { programPlan, adminFrom } from '../../../../lib/c9-auth';
import { storeEvent } from '../../../../lib/c9-coaching';

export const dynamic = 'force-dynamic';

// POST (from the program pages' sync queue) → stores sessions, week 3/6/9 check-ins and fuel answers for the logged-in
// client. Only online plans (Subscription / Premium) are tracked; One-Time stays private on the client's phone.
export async function POST(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return NextResponse.json({ error: 'not logged in' }, { status: 401 });
  const text = await req.text();
  if (text.length > 200_000) return NextResponse.json({ error: 'too large' }, { status: 413 });
  let ev: any; try { ev = JSON.parse(text); } catch { return NextResponse.json({ error: 'bad json' }, { status: 400 }); }
  const plan = await programPlan(req, String(ev?.programId || ''));
  if (plan !== 'online' && !(await adminFrom(req))) return NextResponse.json({ error: 'not tracked on this plan' }, { status: 403 });
  const r = await storeEvent(c, ev, req.nextUrl.origin);
  return NextResponse.json(r, { status: r.ok ? 200 : 400 });
}
