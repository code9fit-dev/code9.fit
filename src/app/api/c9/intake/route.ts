import { NextRequest, NextResponse } from 'next/server';
import { clientFrom, touchClient } from '../../../../lib/c9-client';
import { redis } from '../../../../lib/c9-store';
import { getSub } from '../../../../lib/c9-entitlements';
import { hasPassword } from '../../../../lib/c9-password';
import { validateIntake, getIntake, saveIntake, getConsent, setConsent, getCoaches, setCoaches, routeCoaches, summary, setProfile, COACHES, MIN_AGE } from '../../../../lib/c9-intake';

export const dynamic = 'force-dynamic';
const out = (b: unknown, status = 200) => NextResponse.json(b, { status, headers: { 'Cache-Control': 'no-store' } });

// GET  → { name, intake, consent, coaches, route, summary, coachList }        (logged-in client)
// POST { name?, consent?: {health?, coaching?, bodyscan?}, intake?, coaches?: string[], maxCoaches? }
//   · name is required before an intake can be saved · intake needs health consent · age < 16 is refused, nothing saved
export async function GET(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return out({ loggedIn: false }, 401);
  const [name, intake, consent, coaches] = await Promise.all([redis(['HGET', 'c9:client:' + c.id, 'name']), getIntake(c.id), getConsent(c.id), getCoaches(c.id)]);
  return out({ loggedIn: true, email: c.email, name: name || '', hasPassword: await hasPassword(c.id), intake, consent, coaches, coachList: COACHES, minAge: MIN_AGE,
    route: intake ? routeCoaches(intake) : null, summary: intake ? summary(name || '', intake) : null });
}

export async function POST(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return out({ error: 'Please log in first.', login: true }, 401);
  const b = await req.json().catch(() => ({} as any));
  await touchClient(c);                       // make sure the client record (and the admin list entry) exists

  if (b.name !== undefined) {
    const n = String(b.name || '').trim();
    if (n.length < 2) return out({ error: 'Please add your name.', field: 'name' }, 400);
    await setProfile(c.id, { name: n });
  }
  if (b.consent && typeof b.consent === 'object') await setConsent(c.id, b.consent);

  if (b.intake) {
    const consent = await getConsent(c.id);
    if (!consent.health?.given) return out({ error: 'Please give consent for your health data first.', field: 'consent' }, 400);
    const name = await redis(['HGET', 'c9:client:' + c.id, 'name']);
    if (!name) return out({ error: 'Please add your name.', field: 'name' }, 400);
    const v = validateIntake(b.intake);
    if ('error' in v) return out(v, 400);
    await saveIntake(c.id, c.email, v.intake);
  }

  if (b.coaches !== undefined) {
    const sub = await getSub(c.id);
    const max = Math.min(3, Math.max(1, Number(sub?.coaches || b.maxCoaches || 1)));
    const r = await setCoaches(c.id, b.coaches, max);
    if ('error' in r) return out(r, 400);
  }
  const intake = await getIntake(c.id), name = await redis(['HGET', 'c9:client:' + c.id, 'name']);
  return out({ ok: true, intake, consent: await getConsent(c.id), coaches: await getCoaches(c.id),
    route: intake ? routeCoaches(intake) : null, summary: intake ? summary(name || '', intake) : null });
}
