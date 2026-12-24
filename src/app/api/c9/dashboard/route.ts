import { NextRequest, NextResponse } from 'next/server';
import { clientFrom } from '../../../../lib/c9-client';
import { grants } from '../../../../lib/c9-entitlements';
import { findProgram } from '../../../../lib/c9-catalogue';
import { fileFor } from '../../../../lib/c9-orders';
import { hgetall, redis } from '../../../../lib/c9-store';
import { profile, clientMessages } from '../../../../lib/c9-admin';
import { coachingFor, thread, COACH_TEAM } from '../../../../lib/c9-chat';
import { premiumCount } from '../../../../lib/c9-entitlements';

export const dynamic = 'force-dynamic';
const out = (b: unknown, s = 200) => NextResponse.json(b, { status: s, headers: { 'Cache-Control': 'private, no-store' } });

// GET → everything the client dashboard shows: plan, coaches, programs + progress, coach messages, chat thread.
export async function GET(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return out({ loggedIn: false }, 401);
  const [P, info, g] = await Promise.all([profile(c.id), coachingFor(c.id), grants(c.id)]);
  const now = Date.now();
  const ids = Array.from(new Set([...(info.program ? [info.program] : []), ...Object.keys(g).filter((k) => !(g[k].trial && !(g[k].until && new Date(g[k].until!).getTime() > now)))]));
  const programs = [];
  for (const id of ids) {
    const p = findProgram(id), x = g[id];
    const logs = Object.values(await hgetall(`c9:log:${c.id}:${id}`)).map((s) => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean) as any[];
    logs.sort((a, b) => (a.week - b.week) || (a.day - b.day));
    const last = logs[logs.length - 1] || null, week = last ? Number(last.week) || 1 : 1;
    const efforts = logs.slice(-5).map((l) => Number(l.effort)).filter((n) => n > 0);
    const online = !!x && (x.kind === 'premium' || (x.kind === 'manual' && x.plan === 'online')) && !!x.until && new Date(x.until).getTime() > now;
    programs.push({ id, name: p?.name || id, weeks: p?.weeks || 9, url: `/code9-${fileFor(id)}.html`,
      access: x ? (x.kind === 'premium' && online ? 'premium' : x.trial ? 'trial' : online ? 'online' : 'onetime') : 'subscription',
      until: x?.until || null, sessions: logs.length, week, thisWeek: logs.filter((l) => Number(l.week) === week).length,
      avgEffort: efforts.length ? Math.round(efforts.reduce((a, b) => a + b, 0) / efforts.length * 10) / 10 : null,
      last: last ? { week: last.week, day: last.day, workout: last.workout || '', at: last.completedAt || last.receivedAt || null } : null });
  }
  const t = (await thread(c.id)).slice(-40);
  const team = info.coaches.map((k) => ({ key: k, name: COACH_TEAM[k].n, lane: COACH_TEAM[k].lane }));
  const nC = `${info.coaches.length} coach${info.coaches.length > 1 ? 'es' : ''}`;
  const label = info.tier === 'premium' ? 'Premium · with Michael' : info.tier === 'subscription' ? (info.sub ? `Subscription · ${nC}` : `Online coaching · ${nC}`) : info.tier === 'onetime' ? 'One-Time · self-guided' : 'Free';
  return out({
    loggedIn: true, email: c.email, name: P.name || '', paused: P.paused, pausedNote: P.paused ? P.pausedNote || null : null,
    tier: info.tier, plan: label, team, program: info.program, programs,
    subscription: info.sub ? { coaches: info.sub.coaches, paidUntil: info.sub.paidUntil } : null,
    hasIntake: !!info.intake, messages: await clientMessages(c.id), chat: t,
    waitingMichael: info.tier === 'premium' ? (await redis(['HGET', 'c9:client:' + c.id, 'waitingMichael'])) || null : null,
    ogNumber: info.tier === 'premium' ? Math.min(33, await premiumCount()) : null,
  });
}
