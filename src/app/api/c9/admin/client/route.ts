import { NextRequest, NextResponse } from 'next/server';
import { adminFrom } from '../../../../../lib/c9-auth';
import { clientIdFor, validEmail, cleanEmail, touchClient, sendMail, mailShell } from '../../../../../lib/c9-client';
import { redis } from '../../../../../lib/c9-store';
import { grants, revoke } from '../../../../../lib/c9-entitlements';
import { findProgram } from '../../../../../lib/c9-catalogue';
import { michaelSays } from '../../../../../lib/c9-chat';
import { profile, setProfile, setPaused, audit, addMessage, removeMessage, addProgramWeeks, setProgramUntil, addSubWeeks, removeClient, cleanText } from '../../../../../lib/c9-admin';

export const dynamic = 'force-dynamic';
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const day = (d?: string | null) => d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
const site = (req: NextRequest) => process.env.C9_SITE_URL || req.nextUrl.origin;
const escHtml = (s: string) => s.replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m] as string));

// POST { action, client | email, … }  (admin only) — every change is written to the client's history.
//   create      { email, name?, note?, welcome? }            add a client (welcome = email them how to log in)
//   profile     { client, name?, note? }                     name (client sees it) · private coach note (only you see it)
//   pause       { client, note? } / resume { client }        switch all their access off / on
//   weeks       { client, program, weeks, notify? }          free online weeks (a program they don't own = a trial)
//   until       { client, program, until }                   set the online end date by hand (empty = end now)
//   subweeks    { client, weeks }                            extra weeks on a Subscription (access, not billing)
//   revoke      { client, program }                          take one program away
//   message     { client, text, program?, notify? }          a note the client sees on their account + in the program
//   unmessage   { client, id }                               delete a note
//   delete      { client, confirm: <their email> }           cancel any live subscription + delete their data
export async function POST(req: NextRequest) {
  const by = (await adminFrom(req));
  if (!by) return bad('admin only', 401);
  const b = await req.json().catch(() => ({} as any));
  const action = String(b.action || '');

  if (action === 'create') {
    if (!validEmail(b.email)) return bad('That email doesn’t look right.');
    const c = { id: clientIdFor(b.email), email: cleanEmail(b.email) };
    const existed = !!(await redis(['HGET', 'c9:client:' + c.id, 'email']));
    await touchClient(c, existed ? {} : { addedBy: by });
    await setProfile(c.id, { name: b.name, note: b.note });
    await audit(c.id, by, existed ? 'Updated (client already existed)' : 'Client added');
    let mailed = false;
    if (b.welcome) {
      const hi = cleanText(b.name, 60).split(' ')[0];
      mailed = await sendMail(c.email, 'Welcome to Code9 Fitness', mailShell('welcome', `<p>${hi ? 'Hi ' + escHtml(hi) + ',' : 'Hi,'}</p><p>Your Code9 account is ready. Log in with this email address — you’ll get a 6-digit code, no password needed.</p><p><a href="${site(req)}/code9-login.html" style="color:#94703F;font-weight:700">Log in to Code9 →</a></p>`));
      if (mailed) await audit(c.id, by, 'Welcome email sent');
    }
    return NextResponse.json({ ok: true, clientId: c.id, existed, mailed });
  }

  const id = String(b.client || (validEmail(b.email) ? clientIdFor(b.email) : ''));
  if (!/^c9_[0-9a-f]{16}$/.test(id)) return bad('Client not valid.');
  const P = await profile(id);
  if (!P.email) return bad('Client not found.', 404);
  const prog = (x: unknown) => { const p = findProgram(String(x || '')); return p ? p : null; };
  const weeks = Math.round(Number(b.weeks));

  switch (action) {
    case 'profile': {
      await setProfile(id, { name: b.name, note: b.note });
      await audit(id, by, 'Profile updated' + (b.name !== undefined ? ` · name “${cleanText(b.name, 60)}”` : '') + (b.note !== undefined ? ' · coach note' : ''));
      return NextResponse.json({ ok: true });
    }
    case 'pause': case 'resume': {
      await setPaused(id, action === 'pause', b.note);
      await audit(id, by, action === 'pause' ? 'Access paused' + (b.note ? ` · “${cleanText(b.note, 300)}”` : '') : 'Access resumed');
      return NextResponse.json({ ok: true });
    }
    case 'weeks': {
      const p = prog(b.program); if (!p) return bad('Program not valid.');
      if (!(weeks >= 1 && weeks <= 52)) return bad('Weeks: 1 to 52.');
      const had = !!(await grants(id))[p.id];
      const g = await addProgramWeeks(id, p.id, weeks);
      await audit(id, by, `+${weeks} free week${weeks > 1 ? 's' : ''} · ${p.name}${had ? '' : ' (trial)'} · online until ${day(g.until)}`);
      let mailed = false;
      if (b.notify) mailed = await sendMail(P.email, `${weeks} free week${weeks > 1 ? 's' : ''} on Code9`, mailShell('a gift from your coach',
        `<p>${P.name ? 'Hi ' + escHtml(P.name.split(' ')[0]) + ',' : 'Hi,'}</p><p>You’ve got <b>${weeks} free week${weeks > 1 ? 's' : ''}</b> of <b>${escHtml(p.name)}</b> online — tracked with you until <b>${day(g.until)}</b>.</p><p><a href="${site(req)}/code9-account.html" style="color:#94703F;font-weight:700">Open your account →</a></p>`));
      return NextResponse.json({ ok: true, until: g.until, mailed });
    }
    case 'until': {
      const p = prog(b.program); if (!p) return bad('Program not valid.');
      const g = await setProgramUntil(id, p.id, b.until || null); if (!g) return bad('The client doesn’t have this program.');
      await audit(id, by, `Online end date · ${p.name} → ${day(g.until)}`);
      return NextResponse.json({ ok: true, until: g.until });
    }
    case 'subweeks': {
      if (!(weeks >= 1 && weeks <= 52)) return bad('Weeks: 1 to 52.');
      const s = await addSubWeeks(id, weeks); if (!s) return bad('This client has no Subscription.');
      await audit(id, by, `+${weeks} week${weeks > 1 ? 's' : ''} on the Subscription · access until ${day(s.paidUntil)}`);
      return NextResponse.json({ ok: true, paidUntil: s.paidUntil });
    }
    case 'revoke': {
      const p = prog(b.program); if (!p) return bad('Program not valid.');
      await revoke(id, p.id); await audit(id, by, `Removed · ${p.name}`);
      return NextResponse.json({ ok: true });
    }
    case 'message': {
      const text = cleanText(b.text, 1500); if (!text) return bad('Write a message first.');
      const p = b.program ? prog(b.program) : null; if (b.program && !p) return bad('Program not valid.');
      const m = await addMessage(id, text, p ? p.id : null, by);
      await michaelSays(id, text);                                   // shows in the client's Chat with coach too
      await redis(['HDEL', 'c9:client:' + id, 'waitingMichael', 'needsMichael']);
      await audit(id, by, 'Message' + (p ? ` (${p.name})` : '') + `: “${text.slice(0, 80)}${text.length > 80 ? '…' : ''}”`);
      let mailed = false;
      if (b.notify) mailed = await sendMail(P.email, 'A note from your Code9 coach', mailShell('from your coach',
        `<p style="white-space:pre-line">${escHtml(text)}</p><p><a href="${site(req)}/code9-account.html" style="color:#94703F;font-weight:700">Open your account →</a></p>`));
      return NextResponse.json({ ok: true, message: m, mailed });
    }
    case 'unmessage': {
      await removeMessage(id, String(b.id || '')); await audit(id, by, 'Message deleted');
      return NextResponse.json({ ok: true });
    }
    case 'delete': {
      if (cleanEmail(b.confirm) !== P.email) return bad('Type the client’s email to confirm.');
      const r = await removeClient(id);
      if (!r.ok) return bad(r.error || 'Could not remove.', 502);
      console.log('[c9] admin', by, 'removed client', id, r.canceledSub ? '(subscription cancelled)' : '');
      return NextResponse.json({ ok: true, canceledSub: !!r.canceledSub });
    }
  }
  return bad('Unknown action.');
}
