/**
 * Code9 Fitness — Premium pricing (single source of truth).
 *
 * Fibonacci ladder, one stage per 33 Premium clients:
 *   Stage 1  OG 33      €89   (clients 1–33)      ← live
 *   Stage 2  Standard   €144  (from client 34)    ← switches on automatically
 *   Stage 3  (planned)  €233  — not active yet; add it here when you're ready.
 *
 * Checkout must ALWAYS charge getPremiumPrice().cents from the server —
 * never a price sent by the browser.
 */

import { findProgram } from "./c9-catalogue";

/** Other tiers (Fibonacci menu: 0 · 21 · 55 · 89 · 144). */
export const TIERS = {
  free: { cents: 0 },
  oneTime: { cents: 5500 },              // €55, one payment, 9-week program to keep
  oneTimeStarter: { cents: 3400 },       // €34, one payment, 4-week Starters (Fibonacci)
  subscription: { centsPerMonth: 2100 }, // €21 / month
} as const;

export type PremiumStage = "founding" | "standard";

export const PREMIUM = {
  weeks: 9,
  currency: "EUR",
  foundingCents: 8900,   // €89  — the OG 33
  standardCents: 14400,  // €144 — after the OG 33 spots are gone
  foundingSpots: 33,
} as const;

/**
 * How many Premium clients have paid so far.
 * For now this reads an env variable you update by hand (C9_PREMIUM_SOLD=12).
 * Later, swap the body for a count from your payments table, e.g.
 *   return db.order.count({ where: { tier: "premium", status: "paid" } });
 */
export async function premiumSold(): Promise<number> {
  const n = Number(process.env.C9_PREMIUM_SOLD ?? 0);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

export async function getPremiumPrice() {
  const sold = await premiumSold();
  const founding = sold < PREMIUM.foundingSpots;
  const cents = founding ? PREMIUM.foundingCents : PREMIUM.standardCents;
  return {
    stage: (founding ? "founding" : "standard") as PremiumStage,
    cents,                                              // total incl. BTW
    perWeekCents: Math.round(cents / PREMIUM.weeks),    // €9.89 / €16.00
    perPhaseCents: Math.round(cents / 3),               // 3 phases of 3 weeks
    weeks: PREMIUM.weeks,
    currency: PREMIUM.currency,
    foundingSpots: PREMIUM.foundingSpots,
    spotsLeft: founding ? PREMIUM.foundingSpots - sold : 0,
    nextCents: founding ? PREMIUM.standardCents : null,  // shown as the "after" price
  };
}

/* ---------- Cart: one line per order, priced on the server ---------- */

export type C9Tier = "free" | "one-time" | "subscription" | "premium";

export type CartLine = {
  tier: C9Tier;
  programId: string | null;
  title: string;           // e.g. "Code9 Premium · Peachy Pump"
  detail: string;          // e.g. "9 weeks · one payment"
  cents: number;           // charged ONCE (or per month for subscription)
  billing: "free" | "once" | "monthly";
  stage?: PremiumStage;
};

export function normaliseTier(raw: string | null | undefined): C9Tier | null {
  const t = (raw || "").toLowerCase().replace(/[\s_]/g, "-");
  if (t === "free") return "free";
  if (t === "one-time" || t === "onetime") return "one-time";
  if (t === "subscription") return "subscription";
  if (t === "premium") return "premium";
  return null;
}

/** Returns the single cart line for a tier + program, or an error message. */
export async function cartLine(tierRaw: string | null, programId: string | null):
  Promise<{ line: CartLine } | { error: string }> {
  const tier = normaliseTier(tierRaw);
  if (!tier) return { error: "Unknown plan." };
  const program = findProgram(programId);
  if (programId && !program) return { error: "Unknown program." };
  if (tier === "one-time" && !program) return { error: "Pick a program first." };
  const name = program ? " · " + program.name : "";

  if (tier === "free")
    return { line: { tier, programId: program?.id ?? null, title: "Code9 Free" + name, detail: "1-day preview · no card needed", cents: 0, billing: "free" } };

  if (tier === "one-time") {
    const starter = program!.weeks === 4;
    const cents = starter ? TIERS.oneTimeStarter.cents : TIERS.oneTime.cents;
    return { line: { tier, programId: program!.id, title: "Code9 One-Time" + name, detail: program!.weeks + " weeks · yours to keep · one payment", cents, billing: "once" } };
  }

  if (tier === "subscription")
    return { line: { tier, programId: program?.id ?? null, title: "Code9 Subscription" + name, detail: "Billed monthly · cancel anytime", cents: TIERS.subscription.centsPerMonth, billing: "monthly" } };

  const p = await getPremiumPrice();
  return { line: { tier, programId: program?.id ?? null, title: "Code9 Premium" + name,
    detail: (p.stage === "founding" ? "OG 33 · " : "") + p.weeks + " weeks · one payment", cents: p.cents, billing: "once", stage: p.stage } };
}
