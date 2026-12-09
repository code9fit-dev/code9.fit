import { getCoachBySlug, type Tier } from "@/data/coaches";
import { PAYMENT_TIERS } from "@/lib/payments/tiers";
import { createMolliePayment } from "@/lib/payments/mollie";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface CartItem {
  type: "program" | "coach";
  slug: string;
  name: string;
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    coachSlug?: string;
    tier?: Tier;
    programSlug?: string;
    items?: CartItem[];
  };
  const { coachSlug, tier, programSlug, items } = body;
  const cfg = tier ? PAYMENT_TIERS[tier] : undefined;
  if (!tier || !cfg) {
    return Response.json({ error: "Unknown or non-purchasable tier." }, { status: 400 });
  }
  if (cfg.mode === "subscription") {
    return Response.json(
      { error: "Subscriptions aren't available yet. Choose One-Time or Premium." },
      { status: 501 },
    );
  }

  const origin = req.headers.get("origin") ?? new URL(req.url).origin;
  let description: string;
  let redirectUrl: string;
  const metadata: Record<string, string> = { tier };

  if (coachSlug) {
    const coach = getCoachBySlug(coachSlug);
    if (!coach || !coach.tiers.includes(tier)) {
      return Response.json({ error: "Unknown coach or tier." }, { status: 400 });
    }
    description = `Code9 ${tier} · ${coach.name}`;
    redirectUrl = `${origin}/checkout/success?coach=${coachSlug}&tier=${encodeURIComponent(tier)}`;
    metadata.coachSlug = coachSlug;
    if (programSlug) metadata.programSlug = programSlug;
  } else if (items && items.length > 0) {
    const slugs = items.map((i) => i.slug).join(",");
    description = `Code9 ${tier} · ${items.map((i) => i.name).join(", ")}`.slice(0, 250);
    redirectUrl = `${origin}/checkout/success?items=${encodeURIComponent(slugs)}&tier=${encodeURIComponent(tier)}`;
    metadata.items = slugs;
  } else {
    return Response.json({ error: "Invalid checkout request." }, { status: 400 });
  }

  const isPublic = /^https:\/\//.test(origin) && !/localhost|127\.0\.0\.1/.test(origin);
  const result = await createMolliePayment({
    amountCents: cfg.amount,
    description,
    redirectUrl,
    webhookUrl: isPublic ? `${origin}/api/mollie/webhook` : undefined,
    metadata,
  });
  if ("error" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json({ url: result.url });
}
