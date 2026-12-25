import { NextRequest, NextResponse } from 'next/server';
import { adminFrom } from '../../../../../lib/c9-auth';
import { redis, hgetall } from '../../../../../lib/c9-store';
import { grants, getSub, subActive, premiumCount } from '../../../../../lib/c9-entitlements';
import { getReport, clientContext } from '../../../../../lib/c9-coaching';
import { messages, history } from '../../../../../lib/c9-admin';
import { thread } from '../../../../../lib/c9-chat';
import { getJSON } from '../../../../../lib/c9-store';
import { getIntake, getConsent, getCoaches, COACHES } from '../../../../../lib/c9-intake';

export const dynamic = 'force-dynamic';

// GET → every client with purchases, subscription, last activity and their 3/6/9 reports (admin only)
// GET ?client=c9_… → one client with recent training as text
export async function GET(req: NextRequest) {
  if (!(await adminFrom(req))) return NextResponse.json({ error: 'admin only' }, { status: 401 });
  const one = req.nextUrl.searchParams.get('client');
  const ids: string[] = one ? [one] : ((await redis(['SMEMBERS', 'c9:clients'])) || []);
  const clients = [];
  for (const id of ids) {
    const info = await hgetall('c9:client:' + id), sub = await getSub(id), g = await grants(id);
    const repKeys: string[] = (await redis(['SMEMBERS', 'c9:reports:' + id])) || [];
    const reports = [];
    for (const k of repKeys) { const [p, b] = k.split(':'); const r: any = await getReport(id, p, Number(b)); if (r) reports.push({ program: r.program, weeks: r.weeks, text: r.text, ai: r.ai, createdAt: r.createdAt }); }
    const { pw, ...safe } = info;                       // the password hash never leaves the server
    clients.push({ id, ...safe, hasPassword: !!pw, paused: info.paused === '1', programs: g, subscription: sub ? { ...sub, active: subActive(sub) } : null, reports,
      ...(one ? { training: await clientContext(id, undefined, 30), messages: await messages(id), history: await history(id),
        chat: (await thread(id)).slice(-16), coachNotes: ((await getJSON<any[]>('c9:coachnotes:' + id)) || []).slice(0, 8),
        intake: await getIntake(id), consent: await getConsent(id), coaches: (await getCoaches(id)).map((k) => COACHES[k]) } : {}) });
  }
  clients.sort((a: any, b: any) => String(b.lastActive || b.lastSeen || '').localeCompare(String(a.lastActive || a.lastSeen || '')));
  return NextResponse.json({ clients, premiumPaid: await premiumCount() }, { headers: { 'Cache-Control': 'no-store' } });
}
