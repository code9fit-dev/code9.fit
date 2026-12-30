/**
 * The Shared Workout Knowledge Base (§2.9). All 9 coaches retrieve from this
 * one library — programs are tagged, not owned. Every entry is fully refined
 * from the ImpactShredz source into the canonical schema.
 */

import type { Equipment, Goal, Level, Program } from "./types";
// Fat-to-Fit Series
import { fatToFitLowBudget } from "./fat-to-fit-light-budget";
import { fatToFitBase } from "./fat-to-fit-base";
import { fatToFitFoundationsHome } from "./fat-to-fit-foundations-home";
import { fatToFitFoundationsGym } from "./fat-to-fit-foundations-gym";
import { fatToFitMomentumHome } from "./fat-to-fit-momentum-home";
import { fatToFitMomentumGym } from "./fat-to-fit-momentum-gym";
import { fatToFitFunctional } from "./fat-to-fit-intermediate";
import { fatToFitMetcon } from "./fat-to-fit-advanced-metcon";
// Hybrid Series
import { hybridFocusBase } from "./hybrid-base";
import { hybridBase4Day } from "./hybrid-base-4day";
import { hybridBase6Day } from "./hybrid-base-6day";
import { hybridPerformance } from "./hybrid-performance";
import { hybridAthlete } from "./hybrid-athlete";
import { hybridRace } from "./hybrid-race";
import { hybridExplosive } from "./hybrid-explosive";
import { hybridSport } from "./hybrid-sport";
// Lean Bulk Series
import { leanBulk9Week } from "./lean-bulk";
import { leanBulk9Week2 } from "./lean-bulk-2";
// Peachy Series
import { peachyPump } from "./peachy-pump";
import { peachyProgression } from "./peachy-progression";
import { peachyProgression3Day } from "./peachy-progression-3day";
import { peachyProgression4Day } from "./peachy-progression-4day";
import { peachyProgression5Day } from "./peachy-progression-5day";
// 3-day/week and 4-day/week generic series

export * from "./types";

import { bodyweightStarter } from "./bodyweight-starter";
import { essentials } from "./essentials";
import { machineStarter } from "./machine-starter";
import { peachyHome } from "./peachy-home";
import { strong40 } from "./strong-40";
import { fatToFitLeanThree } from "./fat-to-fit-lean-three";
import { peachySculpt } from "./peachy-sculpt";
import { buildFullBody } from "./build-full-body";
import { buildPpl3 } from "./build-ppl-3";
import { buildHomeDb } from "./build-home-db";
import { buildUpperLower } from "./build-upper-lower";
import { buildAthletic } from "./build-athletic";
import { buildPpl6 } from "./build-ppl-6";
import { menopauseStrong2 } from "./menopause-strong-2";
import { menopauseStrong3 } from "./menopause-strong-3";
import { menopauseStrong4 } from "./menopause-strong-4";
export const library: Program[] = [
  // 3-day/week series (C9F) — one per training-goal category
  // 4-day/week series (C9F) — one per training-goal category
  // Fat-to-Fit Series (Code9 Fitness)
  fatToFitBase,
  fatToFitLowBudget,
  fatToFitFoundationsHome,
  fatToFitFoundationsGym,
  fatToFitMomentumHome,
  fatToFitMomentumGym,
  fatToFitFunctional,
  fatToFitMetcon,
  // Hybrid Series (Code9 Fitness)
  hybridFocusBase,
  hybridBase4Day,
  hybridBase6Day,
  hybridPerformance,
  hybridAthlete,
  hybridRace,
  hybridExplosive,
  hybridSport,
  // Lean Bulk Series (Code9 Fitness)
  leanBulk9Week,
  leanBulk9Week2,
  // Peachy Series (Code9 Fitness)
  peachyPump,
  peachyProgression,
  peachyProgression3Day,
  peachyProgression4Day,
  peachyProgression5Day,
  bodyweightStarter,
  essentials,
  machineStarter,
  peachyHome,
  strong40,
  fatToFitLeanThree,
  peachySculpt,
  buildFullBody,
  buildPpl3,
  buildHomeDb,
  buildUpperLower,
  buildAthletic,
  buildPpl6,
  menopauseStrong2,
  menopauseStrong3,
  menopauseStrong4,
];

export function getProgram(id: string): Program | undefined {
  return library.find((p) => p.meta.id === id);
}

/** Retrieval hint for coaches: filter by what the client actually needs. */
export function findPrograms(filter: {
  goal?: Goal;
  level?: Level;
  equipment?: Equipment;
  personaSlug?: string;
}): Program[] {
  return library.filter((p) => {
    if (filter.goal && !p.meta.goals.includes(filter.goal)) return false;
    if (filter.level && p.meta.level !== filter.level) return false;
    if (filter.equipment && p.meta.equipment !== filter.equipment) return false;
    if (filter.personaSlug && !p.meta.personaTags.includes(filter.personaSlug))
      return false;
    return true;
  });
}

export const purchasablePrograms = (): Program[] =>
  library.filter((p) => p.meta.purchasable);
