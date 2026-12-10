import { NextRequest, NextResponse } from 'next/server';
import { clientFrom } from '../../../../lib/c9-client';
import { grants, getSub, subActive } from '../../../../lib/c9-entitlements';
import { findProgram, CATALOGUE } from '../../../../lib/c9-catalogue';
import { fileFor } from '../../../../lib/c9-orders';

export const dynamic = 'force-dynamic';

// GET → who's logged in + what they own (for the account page and the site header)
export async function GET(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return NextResponse.json({ loggedIn: false }, { headers: { 'Cache-Control': 'private, no-store' } });
  const g = await grants(c.id), sub = await getSub(c.id), now = Date.now();
  const programs = Object.entries(g).map(([id, x]) => {
    const p = findProgram(id);
    const online = (x.kind === 'premium' || (x.kind === 'manual' && x.plan === 'online')) && !!x.until && new Date(x.until).getTime() > now;
    return { id, name: p?.name || id, url: `/code9-${fileFor(id)}.html`, kind: x.kind, plan: online ? 'online' : 'onetime', until: x.until || null };
  });
  const active = subActive(sub);
  return NextResponse.json({
    loggedIn: true, email: c.email, clientId: c.id, programs,
    subscription: sub ? { status: sub.status, active, coaches: sub.coaches, paidUntil: sub.paidUntil || null, program: sub.program || null } : null,
    allPrograms: active ? CATALOGUE.filter((p) => p.weeks === 9).map((p) => ({ id: p.id, name: p.name, url: `/code9-${fileFor(p.id)}.html` })) : [],
  }, { headers: { 'Cache-Control': 'private, no-store' } });
}
