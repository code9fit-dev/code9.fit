import { NextRequest, NextResponse } from 'next/server';
import { clientFrom } from '../../../../lib/c9-client';
import { send, thread } from '../../../../lib/c9-chat';

export const dynamic = 'force-dynamic';

// GET → the chat thread · POST { text, to?: 'michael' } → { messages: [the client's message, the coach's reply] }
export async function GET(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return NextResponse.json({ error: 'Please log in.' }, { status: 401 });
  return NextResponse.json({ chat: (await thread(c.id)).slice(-40) }, { headers: { 'Cache-Control': 'no-store' } });
}
export async function POST(req: NextRequest) {
  const c = clientFrom(req);
  if (!c) return NextResponse.json({ error: 'Please log in.' }, { status: 401 });
  const b = await req.json().catch(() => ({} as any));
  const r: any = await send(c, String(b.text || ''), b.to === 'michael' ? 'michael' : undefined);
  return NextResponse.json(r, { status: r.status || 200, headers: { 'Cache-Control': 'no-store' } });
}
