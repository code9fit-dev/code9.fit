import { NextRequest, NextResponse } from 'next/server';
import { adminFrom } from '../../../../../lib/c9-auth';
import { clientIdFor, validEmail, cleanEmail, touchClient } from '../../../../../lib/c9-client';
import { grant, revoke, addDays, PREMIUM_ONLINE_DAYS } from '../../../../../lib/c9-entitlements';
import { findProgram } from '../../../../../lib/c9-catalogue';

export const dynamic = 'force-dynamic';

// POST { email, program, plan: "onetime" | "online" | "premium" | "remove", days? } → give (or take) access by hand (admin only).
// For: clients who paid another way, OG 33 you onboard yourself, friends & testers.
export async function POST(req: NextRequest) {
  if (!adminFrom(req)) return NextResponse.json({ error: 'admin only' }, { status: 401 });
  const b = await req.json().catch(() => ({} as any));
  if (!validEmail(b.email) || !findProgram(b.program)) return NextResponse.json({ error: 'Email or program not valid.' }, { status: 400 });
  const c = { id: clientIdFor(b.email), email: cleanEmail(b.email) };
  await touchClient(c);
  if (b.plan === 'remove') { await revoke(c.id, b.program); return NextResponse.json({ ok: true, removed: true }); }
  const now = new Date().toISOString(), online = b.plan === 'online';
  if (b.plan === 'premium') { await grant(c.id, b.program, { kind: 'premium', at: now, until: addDays(now, Number(b.days) || PREMIUM_ONLINE_DAYS), ref: 'manual' });
    return NextResponse.json({ ok: true, clientId: c.id, plan: 'premium' }); }
  await grant(c.id, b.program, { kind: 'manual', plan: online ? 'online' : 'onetime', at: now, ...(online ? { until: addDays(now, Number(b.days) || PREMIUM_ONLINE_DAYS) } : {}) });
  return NextResponse.json({ ok: true, clientId: c.id });
}
