import { NextRequest, NextResponse } from 'next/server';
import { adminFrom, isOwner, ownerEmails, getAdminRecord, saveAdminRecord, deleteAdminRecord, listAdminRecords, newInvite } from '../../../../../lib/c9-auth';
import { sendMail, mailShell, cleanEmail } from '../../../../../lib/c9-client';

export const dynamic = 'force-dynamic';
const out = (b: unknown, s = 200) => NextResponse.json(b, { status: s, headers: { 'Cache-Control': 'no-store' } });
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));

// GET  → { me, role, team }                       any admin can see who has access (never a password or token)
// POST { action: 'invite', email, name }          owner only · emails a link to set their own password (valid 72 h)
//      { action: 'resend', email }                owner only · new link, old one stops working
//      { action: 'remove', email }                owner only · access ends on their next click
export async function GET(req: NextRequest) {
  const me = await adminFrom(req);
  if (!me) return out({ error: 'admin only' }, 401);
  const added = (await listAdminRecords()).map((a) => ({ email: a.email, name: a.name, role: 'admin', status: a.hash ? 'active' : (a.invite && a.invite.exp > Date.now() ? 'invited' : 'invite expired'), addedBy: a.addedBy, addedAt: a.addedAt, lastLogin: a.lastLogin || null }));
  const team = [...ownerEmails().map((e) => ({ email: e, name: 'Owner', role: 'owner', status: 'active' })), ...added.sort((a, b) => a.addedAt.localeCompare(b.addedAt))];
  return out({ me, role: isOwner(me) ? 'owner' : 'admin', team });
}

export async function POST(req: NextRequest) {
  const me = await adminFrom(req);
  if (!me) return out({ error: 'admin only' }, 401);
  if (!isOwner(me)) return out({ error: 'Only the owner can add or remove admins.' }, 403);
  const b = await req.json().catch(() => ({} as any));
  const email = cleanEmail(b.email || '');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return out({ error: 'Enter a valid email.' }, 400);
  if (isOwner(email)) return out({ error: 'That’s an owner account. Owners are set in Vercel.' }, 400);
  const site = process.env.C9_SITE_URL || req.nextUrl.origin;
  const sendInvite = async (name: string, token: string) => sendMail(email, 'You’ve been given admin access to Code9 Fitness', mailShell('admin access',
    `<p>Hi ${esc(name)},</p><p>Michael has given you admin access to Code9 Fitness. Set your own password to log in. The link works once and expires in 72 hours.</p>
     <p><a href="${site}/code9-admin.html?invite=${token}&email=${encodeURIComponent(email)}" style="color:#94703F;font-weight:700">Set my admin password →</a></p>
     <p style="color:#8E968F;font-size:13px">Didn’t expect this? Ignore this email and nothing happens.</p>`));

  if (b.action === 'invite') {
    const name = String(b.name || '').trim().slice(0, 60) || email.split('@')[0];
    if (await getAdminRecord(email)) return out({ error: 'That person is already on the team.' }, 409);
    const inv = newInvite();
    await saveAdminRecord({ email, name, invite: inv.stored, addedBy: me, addedAt: new Date().toISOString() });
    const mailed = await sendInvite(name, inv.token);
    return out({ ok: true, mailed, link: mailed ? undefined : `${site}/code9-admin.html?invite=${inv.token}&email=${encodeURIComponent(email)}` });
  }
  const rec = await getAdminRecord(email);
  if (!rec) return out({ error: 'Not on the team.' }, 404);
  if (b.action === 'resend') {
    if (rec.hash) return out({ error: 'They’ve already set a password.' }, 400);
    const inv = newInvite(); rec.invite = inv.stored; await saveAdminRecord(rec);
    const mailed = await sendInvite(rec.name, inv.token);
    return out({ ok: true, mailed, link: mailed ? undefined : `${site}/code9-admin.html?invite=${inv.token}&email=${encodeURIComponent(email)}` });
  }
  if (b.action === 'remove') { await deleteAdminRecord(email); return out({ ok: true }); }
  return out({ error: 'Unknown action.' }, 400);
}
