// GET /api/c9/admin/program?file=code9-<program>.html → the FULL program page (every week unlocked), admin only.
// The full pages live in src/c9-admin-pages (never in /public). Not logged in → back to the admin login.
import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { adminFrom } from '../../../../../lib/c9-auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const file = req.nextUrl.searchParams.get('file') || '';
  if (!/^code9-[a-z0-9-]+\.html$/.test(file)) return NextResponse.json({ error: 'Unknown program' }, { status: 404 });
  if (!(await adminFrom(req))) return NextResponse.redirect(new URL('/code9-admin.html', req.url));
  let html: string;
  try { html = await readFile(path.join(process.cwd(), 'src', 'c9-admin-pages', file), 'utf8'); }
  catch { return NextResponse.json({ error: 'Unknown program' }, { status: 404 }); }
  return new NextResponse(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
}
