import { NextRequest, NextResponse } from 'next/server';
import { clientFrom } from '../../../../lib/c9-client';
import { grants, getSub, subActive } from '../../../../lib/c9-entitlements';
import { findProgram, CATALOGUE } from '../../../../lib/c9-catalogue';
import { fileFor } from '../../../../lib/c9-orders';
import { profile, clientMessages } from '../../../../lib/c9-admin';
import { getIntake, summary } from '../../../../lib/c9-intake';
import { hasPassword } from '../../../../lib/c9-password';

export const dynamic = 'force-dynamic';

// GET → who's logged in + what they own (for the account page and the site header)
export async function GET(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return NextResponse.json({ loggedIn: false }, { headers: { 'Cache-Control': 'private, no-store' } });
  const g = await grants(c.id), sub = await getSub(c.id), now = Date.now(), P = await profile(c.id);
  const programs = Object.entries(g).filter(([, x]) => !(x.trial && (!x.until || new Date(x.until).getTime() <= now))).map(([id, x]) => {
    const p = findProgram(id);
    const online = (x.kind === 'premium' || (x.kind === 'manual' && x.plan === 'online')) && !!x.until && new Date(x.until).getTime() > now;
    return { id, name: p?.name || id, url: `/code9-${fileFor(id)}.html`, kind: x.kind, plan: online ? 'online' : 'onetime', until: x.until || null, free: x.free || 0, trial: !!x.trial };
  });
  const active = subActive(sub) && !P.paused;
  return NextResponse.json({
    loggedIn: true, email: c.email, clientId: c.id, name: P.name || null, paused: P.paused, pausedNote: P.paused ? P.pausedNote || null : null,
    hasPassword: await hasPassword(c.id), messages: await clientMessages(c.id), intake: await getIntake(c.id).then((i) => i ? summary('', i) : null), programs,
    subscription: sub ? { status: sub.status, active, coaches: sub.coaches, paidUntil: sub.paidUntil || null, program: sub.program || null } : null,
    allPrograms: active ? CATALOGUE.filter((p) => p.weeks === 9).map((p) => ({ id: p.id, name: p.name, url: `/code9-${fileFor(p.id)}.html` })) : [],
  }, { headers: { 'Cache-Control': 'private, no-store' } });
}
