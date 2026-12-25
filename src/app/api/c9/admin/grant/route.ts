import { NextRequest, NextResponse } from 'next/server';
import { adminFrom } from '../../../../../lib/c9-auth';
import { clientIdFor, validEmail, cleanEmail, touchClient, sendMail, mailShell } from '../../../../../lib/c9-client';
import { audit } from '../../../../../lib/c9-admin';
import { grant, revoke, addDays, PREMIUM_ONLINE_DAYS } from '../../../../../lib/c9-entitlements';
import { findProgram } from '../../../../../lib/c9-catalogue';

export const dynamic = 'force-dynamic';

// POST { email, program, plan: "onetime" | "online" | "premium" | "remove", days? } → give (or take) access by hand (admin only).
// For: clients who paid another way, OG 33 you onboard yourself, friends & testers.
export async function POST(req: NextRequest) {
  const by = (await adminFrom(req));
  if (!by) return NextResponse.json({ error: 'admin only' }, { status: 401 });
  const b = await req.json().catch(() => ({} as any));
  if (!validEmail(b.email) || !findProgram(b.program)) return NextResponse.json({ error: 'Email or program not valid.' }, { status: 400 });
  const c = { id: clientIdFor(b.email), email: cleanEmail(b.email) };
  await touchClient(c);
  const name = findProgram(b.program)!.name, site = process.env.C9_SITE_URL || req.nextUrl.origin;
  const tell = async (line: string) => { if (b.notify) { const ok = await sendMail(c.email, 'New on your Code9 account', mailShell('from your coach', `<p>${line}</p><p><a href="${site}/code9-account.html" style="color:#94703F;font-weight:700">Open your account →</a></p>`)); if (ok) await audit(c.id, by, 'Email sent: ' + line.replace(/<[^>]+>/g, '')); } };
  if (b.plan === 'remove') { await revoke(c.id, b.program); await audit(c.id, by, `Removed · ${name}`); return NextResponse.json({ ok: true, removed: true }); }
  const now = new Date().toISOString(), online = b.plan === 'online';
  if (b.plan === 'premium') { await grant(c.id, b.program, { kind: 'premium', at: now, until: addDays(now, Number(b.days) || PREMIUM_ONLINE_DAYS), ref: 'manual' });
    await audit(c.id, by, `Granted · ${name} · Premium (${Number(b.days) || PREMIUM_ONLINE_DAYS} days)`); await tell(`You now have <b>${name}</b> with Premium coaching.`);
    return NextResponse.json({ ok: true, clientId: c.id, plan: 'premium' }); }
  await grant(c.id, b.program, { kind: 'manual', plan: online ? 'online' : 'onetime', at: now, ...(online ? { until: addDays(now, Number(b.days) || PREMIUM_ONLINE_DAYS) } : {}) });
  await audit(c.id, by, `Granted · ${name} · ${online ? `Online (${Number(b.days) || PREMIUM_ONLINE_DAYS} days)` : 'One-Time (self-guided)'}`);
  await tell(`You now have <b>${name}</b>${online ? ' online, tracked with you' : ' — yours to keep, self-guided with the PDF'}.`);
  return NextResponse.json({ ok: true, clientId: c.id });
}
