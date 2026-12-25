// GET /api/c9/access?program=<id>
//   admin            → { role: "admin", email, program, pdf: true }   (every program, in full)
//   paying client    → { role: "member", plan: "online" | "onetime", program, pdf }   (see programPlan / pdfLicense)
//                      onetime = self-guided + PDF; online = tracked live (works offline, syncs later), no PDF
//   everyone else    → { role: "preview" }                 (the page keeps its 1-day preview)
import { NextRequest, NextResponse } from 'next/server';
import { adminFrom, isOwner, programPlan, pdfLicense, ONE_TIME_ONLY } from '../../../../lib/c9-auth';
import { clientFrom } from '../../../../lib/c9-client';
import { getSub, subActive, grants, isPremium } from '../../../../lib/c9-entitlements';
import { PROGRAMS } from '../../../../c9-programs';
import { clientFocus } from '../../../../lib/c9-focus';
import { clientMessages, profile } from '../../../../lib/c9-admin';

export const dynamic = 'force-dynamic';
const json = (body: unknown) => NextResponse.json(body, { headers: { 'Cache-Control': 'private, no-store' } });

// config: what the page needs to know about this visitor (login, links, where to send logged sessions, the AI coach)
const LINKS = { loginUrl: '/code9-login.html', purchaseUrl: '/code9-pricing.html', subscribeUrl: '/code9-pricing.html', accountUrl: '/code9-account.html' };

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('program') || '';
  const load: (typeof PROGRAMS)[string] | undefined = PROGRAMS[id];
  const email = (await adminFrom(req));
  const c = clientFrom(req);
  if (email) return json({ role: 'admin', admin: isOwner(email) ? 'owner' : 'admin', email, program: load ? (await load()).default : undefined, pdf: !!load,
    config: { ...LINKS, loggedIn: true, tier: 'premium', clientId: c?.id || null, webhookUrl: c ? '/api/c9/sessions' : undefined, coachUrl: c ? '/api/c9/coach' : undefined } });
  const plan = id in PROGRAMS ? await programPlan(req, id) : null;
  if (load && plan) {
    const p = ONE_TIME_ONLY.has(id) ? 'onetime' : plan;
    let tier = 'onetime';
    if (p === 'online' && c) tier = (await isPremium(c.id, id)) ? 'premium' : 'subscription';
    return json({ role: 'member', plan: p, program: (await load()).default, pdf: !!(await pdfLicense(req, id)),
      config: { ...LINKS, loggedIn: true, tier, clientId: c?.id || null, messages: c ? await clientMessages(c.id, id) : [], ...(p === 'online' ? { webhookUrl: '/api/c9/sessions', coachUrl: '/api/c9/coach', ...(tier === 'premium' && c ? { focus: await clientFocus(c.id, id) } : {}) } : {}) } });
  }
  const P = c ? await profile(c.id) : null;
  return json({ role: 'preview', config: { ...LINKS, loggedIn: !!c, ...(P && P.paused ? { paused: true, pausedNote: P.pausedNote || null } : {}) } });
}
