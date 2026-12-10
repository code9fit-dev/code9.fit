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
import { premiumCount } from "./c9-entitlements";

/** Other tiers (Fibonacci menu: 0 · 21 · 55 · 89 · 144). */
export const TIERS = {
  free: { cents: 0 },
  oneTime: { cents: 5500 },              // €55, one payment, 9-week program to keep
  oneTimeStarter: { cents: 3400 },       // €34, one payment, 4-week Starters (Fibonacci)
  subscription: { centsPerMonth: 2100 }, // €21 / month (1 coach)
  /** Coaching stack: Fibonacci per month for 1, 2 or 3 coaches (max 3 — all coaches as one is Premium). */
  stack: { 1: 2100, 2: 3400, 3: 5500 } as Record<number, number>,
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
 * How many Premium clients have paid so far = paid Premium orders (counted by the Mollie webhook)
 * + C9_PREMIUM_SOLD (optional: Premium clients you onboarded by hand before payments went live).
 */
export async function premiumSold(): Promise<number> {
  const manual = Number(process.env.C9_PREMIUM_SOLD ?? 0);
  let paid = 0;
  try { paid = await premiumCount(); } catch { /* store down: fall back to the manual number */ }
  return (Number.isFinite(manual) && manual > 0 ? Math.floor(manual) : 0) + paid;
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
  coaches?: number;        // subscription only: 1–3 coaches in the stack
  listCents?: number;      // the normal price, shown crossed out when a code applies
  discount?: { code: string; label: string };
};

/* ---------- "The Golden Discount": one Fibonacci step down (≈ 38% off, 1/φ) ---------- */
const FIB = [1300, 2100, 3400, 5500, 8900, 14400, 23300];
const PRICE_FLOOR_PREMIUM = 8900; // Premium never goes below €89
export function oneStepDown(cents: number, floor = 0): number {
  const i = FIB.indexOf(cents);
  if (i <= 0) return cents;
  return Math.max(FIB[i - 1], floor);
}

/** Applies a student code to a cart line. Premium: never below €89 (no change during the OG 33). */
export function applyStudent(line: CartLine, code: string): CartLine {
  if (line.billing === "free") return line;
  const floor = line.tier === "premium" ? PRICE_FLOOR_PREMIUM : 0;
  const cents = oneStepDown(line.cents, floor);
  if (cents === line.cents) return line;
  return { ...line, listCents: line.cents, cents, discount: { code, label: "Student price" } };
}

export function normaliseTier(raw: string | null | undefined): C9Tier | null {
  const t = (raw || "").toLowerCase().replace(/[\s_]/g, "-");
  if (t === "free") return "free";
  if (t === "one-time" || t === "onetime") return "one-time";
  if (t === "subscription") return "subscription";
  if (t === "premium") return "premium";
  return null;
}

/** Returns the single cart line for a tier + program, or an error message. */
export async function cartLine(tierRaw: string | null, programId: string | null, coachesRaw?: string | number | null):
  Promise<{ line: CartLine } | { error: string }> {
  const tier = normaliseTier(tierRaw);
  if (!tier) return { error: "Unknown plan." };
  const program = findProgram(programId);
  if (programId && !program) return { error: "Unknown program." };
  if (tier === "one-time" && !program) return { error: "Pick a program first." };
  if (program && program.weeks === 4 && (tier === "subscription" || tier === "premium"))
    return { error: "The 4-week Starters are One-Time programs (€34): no subscription or Premium needed." };
  const name = program ? " · " + program.name : "";

  if (tier === "free")
    return { line: { tier, programId: program?.id ?? null, title: "Code9 Free" + name, detail: "1-day preview · no card needed", cents: 0, billing: "free" } };

  if (tier === "one-time") {
    const starter = program!.weeks === 4;
    const cents = starter ? TIERS.oneTimeStarter.cents : TIERS.oneTime.cents;
    return { line: { tier, programId: program!.id, title: "Code9 One-Time" + name, detail: program!.weeks + " weeks · online + PDF to keep · self-guided · one payment", cents, billing: "once" } };
  }

  if (tier === "subscription") {
    const coaches = Math.round(Number(coachesRaw ?? 1));
    if (![1, 2, 3].includes(coaches)) return { error: "Pick 1, 2 or 3 coaches." };
    const label = coaches === 1 ? "1 coach" : coaches + " coaches";
    return { line: { tier, programId: program?.id ?? null, coaches, title: "Code9 Subscription · " + label + name,
      detail: "Coaching stack · we track with you online · billed monthly · cancel anytime", cents: TIERS.stack[coaches], billing: "monthly" } };
  }

  const p = await getPremiumPrice();
  return { line: { tier, programId: program?.id ?? null, title: "Code9 Premium" + name,
    detail: (p.stage === "founding" ? "OG 33 · " : "") + p.weeks + " weeks · we track with you, every set · one payment", cents: p.cents, billing: "once", stage: p.stage } };
}
