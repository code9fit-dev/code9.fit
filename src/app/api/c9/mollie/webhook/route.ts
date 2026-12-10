import { NextRequest, NextResponse } from 'next/server';
import { handlePayment } from '../../../../../lib/c9-orders';

export const dynamic = 'force-dynamic';

// Mollie posts "id=tr_…" here on every status change. We fetch the payment from Mollie ourselves (so it can't be faked),
// act once per payment, and always answer 200 unless something broke (then Mollie retries later).
export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);
  const id = String(form?.get('id') || '');
  if (!/^tr_[A-Za-z0-9]+$/.test(id)) return new NextResponse('ok', { status: 200 });   // subscriptions etc. post other ids: nothing to do
  try {
    const r = await handlePayment(id, req.nextUrl.origin);
    console.log('[c9] mollie', id, r);
    return new NextResponse('ok', { status: 200 });
  } catch (e) {
    console.error('[c9] mollie webhook failed', id, e);
    return new NextResponse('retry', { status: 500 });
  }
}
