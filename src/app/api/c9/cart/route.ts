import { NextRequest, NextResponse } from "next/server";
import { cartLine } from "@/lib/c9-pricing";

export const dynamic = "force-dynamic";

// GET /api/c9/cart?tier=premium&program=peachy-pump
// → { line: { title, detail, cents, billing, ... } }   one line, priced on the server.
// Checkout must call cartLine() again on the server — never trust the browser's amount.
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const res = await cartLine(q.get("tier"), q.get("program"));
  const status = "error" in res ? 400 : 200;
  return NextResponse.json(res, { status, headers: { "Cache-Control": "no-store" } });
}
