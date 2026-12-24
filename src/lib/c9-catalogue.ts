/** Every Code9 program a client can buy (29). ids match src/c9-programs/index.ts. */
export type C9Program = { id: string; name: string; series: string; weeks: 4 | 9 };

export const CATALOGUE: C9Program[] = [
  // Start here (4 weeks)
  { id: "machine-starter", name: "Machine Starter", series: "Start here", weeks: 4 },
  { id: "bodyweight-starter", name: "Bodyweight Starter", series: "Start here", weeks: 4 },
  // Fat-to-Fit
  { id: "fat-to-fit-foundations-gym", name: "Fat-to-Fit Foundations (Gym)", series: "Fat-to-Fit", weeks: 9 },
  { id: "fat-to-fit-foundations-home", name: "Fat-to-Fit Foundations (Home)", series: "Fat-to-Fit", weeks: 9 },
  { id: "fat-to-fit-momentum-gym", name: "Fat-to-Fit Momentum (Gym)", series: "Fat-to-Fit", weeks: 9 },
  { id: "fat-to-fit-momentum-home", name: "Fat-to-Fit Momentum (Home)", series: "Fat-to-Fit", weeks: 9 },
  { id: "fat-to-fit-base", name: "Fat-to-Fit Commit (Gym)", series: "Fat-to-Fit", weeks: 9 },
  { id: "fat-to-fit-light-budget", name: "Fat-to-Fit Commit (Home)", series: "Fat-to-Fit", weeks: 9 },
  { id: "fat-to-fit-lean-three", name: "Fat-to-Fit Lean Three", series: "Fat-to-Fit", weeks: 9 },
  { id: "fat-to-fit-intermediate", name: "Fat-to-Fit Functional", series: "Fat-to-Fit", weeks: 9 },
  { id: "fat-to-fit-advanced-metcon", name: "Fat-to-Fit MetCon", series: "Fat-to-Fit", weeks: 9 },
  // Hybrid
  { id: "hybrid-base-4day", name: "Hybrid Base · 4 days", series: "Hybrid", weeks: 9 },
  { id: "hybrid-base", name: "Hybrid Base · 5 days", series: "Hybrid", weeks: 9 },
  { id: "hybrid-base-6day", name: "Hybrid Base · 6 days", series: "Hybrid", weeks: 9 },
  { id: "hybrid-performance", name: "Hybrid Performance", series: "Hybrid", weeks: 9 },
  { id: "hybrid-athlete", name: "Hybrid Athlete", series: "Hybrid", weeks: 9 },
  { id: "hybrid-race", name: "Hybrid Race", series: "Hybrid", weeks: 9 },
  { id: "hybrid-explosive", name: "Hybrid Explosive", series: "Hybrid", weeks: 9 },
  { id: "hybrid-sport", name: "Hybrid Sport", series: "Hybrid", weeks: 9 },
  // Peachy
  { id: "peachy-pump", name: "Peachy Pump", series: "Peachy", weeks: 9 },
  { id: "peachy-home", name: "Peachy Home", series: "Peachy", weeks: 9 },
  { id: "peachy-progression-3day", name: "Peachy Progression · 3 days", series: "Peachy", weeks: 9 },
  { id: "peachy-progression-4day", name: "Peachy Progression · 4 days", series: "Peachy", weeks: 9 },
  { id: "peachy-progression-5day", name: "Peachy Progression · 5 days", series: "Peachy", weeks: 9 },
  { id: "peachy-progression", name: "Peachy Progression · 6 days", series: "Peachy", weeks: 9 },
  { id: "peachy-sculpt", name: "Peachy Sculpt", series: "Peachy", weeks: 9 },
  // Lean Bulk
  { id: "lean-bulk", name: "Lean Bulk", series: "Lean Bulk", weeks: 9 },
  { id: "lean-bulk-2", name: "Lean Bulk 2.0", series: "Lean Bulk", weeks: 9 },
  { id: "build-full-body", name: "Full Body ×3", series: "Build", weeks: 9 },
  { id: "build-ppl-3", name: "Push · Pull · Legs ×3", series: "Build", weeks: 9 },
  { id: "build-home-db", name: "Home Dumbbell Build", series: "Build", weeks: 9 },
  { id: "build-upper-lower", name: "Upper · Lower ×4", series: "Build", weeks: 9 },
  { id: "build-athletic", name: "Athletic Build", series: "Build", weeks: 9 },
  { id: "build-ppl-6", name: "Push · Pull · Legs ×6", series: "Build", weeks: 9 },
  // Life fit
  { id: "essentials", name: "Code9 Essentials", series: "Life fit", weeks: 9 },
  { id: "strong-40", name: "Strong 40+", series: "Life fit", weeks: 9 },
  { id: "menopause-strong-2", name: "Strong Through Menopause · 2 days", series: "Life fit", weeks: 9 },
  { id: "menopause-strong-3", name: "Strong Through Menopause · 3 days", series: "Life fit", weeks: 9 },
  { id: "menopause-strong-4", name: "Strong Through Menopause · 4 days", series: "Life fit", weeks: 9 },
];

export const findProgram = (id: string | null | undefined) =>
  CATALOGUE.find((p) => p.id === id) ?? null;
