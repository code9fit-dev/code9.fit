import { NextRequest, NextResponse } from 'next/server';
import { clientFrom } from '../../../../lib/c9-client';
import { getOrder, handlePayment, fileFor } from '../../../../lib/c9-orders';

export const dynamic = 'force-dynamic';

// GET ?order=o_… → status for the thank-you page (also re-checks Mollie, in case the webhook is slow)
export async function GET(req: NextRequest) {
  const c = clientFrom(req), id = req.nextUrl.searchParams.get('order') || '';
  let o = id ? await getOrder(id) : null;
  if (!c || !o || o.clientId !== c.id) return NextResponse.json({ error: 'not found' }, { status: 404 });
  if (o.status === 'open' && o.paymentId) { await handlePayment(o.paymentId, req.nextUrl.origin).catch(() => null); o = await getOrder(id); }
  return NextResponse.json({ status: o!.status, title: o!.line.title, tier: o!.line.tier,
    url: o!.line.programId ? `/code9-${fileFor(o!.line.programId)}.html` : '/code9-account.html' }, { headers: { 'Cache-Control': 'no-store' } });
}
