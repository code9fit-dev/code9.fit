import { NextRequest, NextResponse } from 'next/server';
import { adminFrom } from '../../../../../lib/c9-auth';
import { listPromos, buildPromo, savePromo, getPromo, deletePromo } from '../../../../../lib/c9-promo';
import { clientIdFor, sendMail, mailShell } from '../../../../../lib/c9-client';
import { audit } from '../../../../../lib/c9-admin';
import { redis } from '../../../../../lib/c9-store';

export const dynamic = 'force-dynamic';
const out = (b: unknown, s = 200) => NextResponse.json(b, { status: s, headers: { 'Cache-Control': 'no-store' } });

// GET → { promos } · POST { action: 'create' | 'toggle' | 'delete', … }
//   create { code, kind: steps|percent|amount, value, tiers[], programs?, forEmail?, maxUses?, startsAt?, endsAt?, subscription: once|every, label?, note?, notify? }
export async function GET(req: NextRequest) {
  if (!(await adminFrom(req))) return out({ error: 'admin only' }, 401);
  return out({ promos: await listPromos() });
}
export async function POST(req: NextRequest) {
  const by = (await adminFrom(req));
  if (!by) return out({ error: 'admin only' }, 401);
  const b = await req.json().catch(() => ({} as any));
  if (b.action === 'create') {
    const p = buildPromo(b, by);
    if ('error' in p) return out(p, 400);
    if (await getPromo(p.code)) return out({ error: 'That code already exists.' }, 409);
    await savePromo(p);
    let mailed = false;
    if (p.forEmail) {
      const id = clientIdFor(p.forEmail);
      if (await redis(['HGET', 'c9:client:' + id, 'email'])) await audit(id, by, `Personal code ${p.code} · ${p.label}`);
      if (b.notify) {
        const site = process.env.C9_SITE_URL || req.nextUrl.origin;
        const until = p.endsAt ? ` It’s valid until ${new Date(p.endsAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}.` : '';
        mailed = await sendMail(p.forEmail, 'A code from your Code9 coach', mailShell('just for you',
          `<p>Here’s your personal code: <b style="font-size:20px;letter-spacing:.08em">${p.code}</b></p><p>${p.label}${p.tiers.length < 3 ? ' on ' + p.tiers.map((t) => t === 'one-time' ? 'One-Time' : t[0].toUpperCase() + t.slice(1)).join(' or ') : ''}.${until}</p><p><a href="${site}/code9-onboarding.html?code=${p.code}" style="color:#94703F;font-weight:700">Use my code →</a></p>`));
      }
    }
    return out({ ok: true, promo: p, mailed });
  }
  const p = await getPromo(String(b.code || ''));
  if (!p) return out({ error: 'Code not found.' }, 404);
  if (b.action === 'toggle') { p.active = !p.active; await savePromo(p); return out({ ok: true, active: p.active }); }
  if (b.action === 'delete') { await deletePromo(p.code); return out({ ok: true }); }
  return out({ error: 'Unknown action.' }, 400);
}
