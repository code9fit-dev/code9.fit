import { NextResponse } from "next/server";
import { getPremiumPrice } from "@/lib/c9-pricing";

export const dynamic = "force-dynamic";

// Public: the pricing page reads the current Premium price and founding spots left.
export async function GET() {
  const premium = await getPremiumPrice();
  return NextResponse.json({ premium }, { headers: { "Cache-Control": "no-store" } });
}
