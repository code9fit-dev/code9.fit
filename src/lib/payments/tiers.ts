import type { Tier } from "@/data/coaches";

export interface PaidTierConfig {
  amount: number; // in cents (EUR) — for our own price display only
  mode: "payment" | "subscription"; // display hint
  blurb: string;
}

/** Purchasable tiers only — Free is never checked out. Amounts mirror the landing pricing. */
export const PAYMENT_TIERS: Partial<Record<Tier, PaidTierConfig>> = {
  "One-Time": {
    amount: 5500,
    mode: "payment",
    blurb: "A complete structured program from your coach. Yours to keep.",
  },
  Subscription: {
    amount: 2100,
    mode: "subscription",
    blurb: "Your coach adapts weekly as you log progress.",
  },
  Premium: {
    amount: 8900,
    mode: "payment",
    blurb: "Everything in Subscription, plus a human coach reviewing your plan.",
  },
};

export function isPurchasable(tier: Tier): boolean {
  return tier in PAYMENT_TIERS;
}

export function formatPrice(cfg: PaidTierConfig): string {
  const eur = (cfg.amount / 100).toFixed(0);
  return cfg.mode === "subscription" ? `€${eur} / month` : `€${eur} one-time`;
}

