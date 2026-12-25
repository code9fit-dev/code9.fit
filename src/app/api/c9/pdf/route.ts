// GET /api/c9/pdf?program=<id> → the program's PDF, personalised: "© Michael Moller - Code9Fitness (2024) · <name>" on every page + "Prepared for <name>" on the cover.
// Who: admin, or clients allowed by pdfLicense(): One-Time (and Starter) buyers of this program. Subscription / Premium are online-only. Base PDFs live in src/c9-pdfs (never in /public).
import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib';
import { adminFrom, pdfLicense } from '../../../../lib/c9-auth';
import { PROGRAMS } from '../../../../c9-programs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Slot = { page: number; x: number; y: number; w: number; h: number };
const hex = (h: string) => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);

/** Keep only characters the PDF font can draw (accents like é, ø, ü are fine). */
function printable(text: string, font: PDFFont): string {
  let out = '';
  for (const ch of text.normalize('NFC')) {
    try { font.widthOfTextAtSize(ch, 10); out += ch; }
    catch { const base = ch.normalize('NFD').replace(/[̀-ͯ]/g, ''); try { font.widthOfTextAtSize(base, 10); out += base; } catch { /* skip */ } }
  }
  return out.replace(/\s+/g, ' ').trim().slice(0, 80);
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('program') || '';
  if (!PROGRAMS[id]) return NextResponse.json({ error: 'Unknown program' }, { status: 404 });
  const admin = (await adminFrom(req));
  const lic = admin ? { name: 'Michael Moller (admin copy)' } : await pdfLicense(req, id);
  if (!lic) return NextResponse.json({ error: 'The PDF comes with a One-Time purchase of this program. Subscription and Premium are tracked online — log in on your program page (it works offline too).' }, { status: 403 });

  const dir = path.join(process.cwd(), 'src', 'c9-pdfs');
  const [bytes, metaRaw] = await Promise.all([readFile(path.join(dir, `${id}.pdf`)), readFile(path.join(dir, `${id}.json`), 'utf8')]);
  const meta = JSON.parse(metaRaw) as { footer: Slot; footerCover: Slot; cover: Slot };

  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica), bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const name = printable(lic.name, font) || 'Code9 client';
  doc.getPages().forEach((p, i) => {
    const H = p.getHeight(), s = i === 0 ? meta.footerCover : meta.footer, size = 6.4;
    p.drawText(name, { x: s.x + 2.2, y: H - s.y - s.h * 0.78, size, font, color: hex(i === 0 ? '#8E968F' : '#6B6A62') });
  });
  const c = meta.cover, first = doc.getPage(0);
  first.drawText(printable(lic.name, bold) || name, { x: c.x, y: first.getHeight() - c.y - 22 * 0.95, size: 22, font: bold, color: hex('#F5F1EA') });
  // Personal-copy notice (cover) — the © line with the name is already on every page's footer.
  first.drawText('Personal copy · © Michael Moller - Code9Fitness. Not to be shared, copied or resold.', { x: c.x, y: first.getHeight() - c.y - 22 * 0.95 - 16, size: 7, font, color: hex('#B8915A') });
  doc.setSubject(`Personal copy for ${name}`);
  doc.setKeywords(['Code9 Fitness', id, `Licensed to ${name}`]);
  doc.setModificationDate(new Date());

  const out = await doc.save();
  const ascii = name.replace(/[øØ]/g, 'o').replace(/[æÆ]/g, 'ae').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const file = `Code9-${id}-${ascii.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '')}.pdf`;
  return new NextResponse(Buffer.from(out), { headers: {
    'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${file}"`, 'Cache-Control': 'private, no-store' } });
}
