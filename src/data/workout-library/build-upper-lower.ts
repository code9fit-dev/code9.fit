import type { Program } from "./types";

export const buildUpperLower: Program = {
  "meta": {
    "id": "build-upper-lower",
    "title": "Upper · Lower ×4",
    "weeks": 9,
    "level": "intermediate",
    "goals": [
      "muscle-gain"
    ],
    "equipment": "full-gym",
    "primaryCategory": "Build",
    "personaTags": [],
    "source": "Code9 Fitness",
    "copyright": "© Code9 Fitness (C9F)",
    "daysPerWeek": 4,
    "refined": false,
    "purchasable": true
  },
  "focus": "Learn every lift with clean reps. Stop each set with 2–3 good reps left; start near the bottom of each rep range.",
  "goalStatement": "Learn every lift with clean reps. Stop each set with 2–3 good reps left; start near the bottom of each rep range.",
  "overview": "Foundation (weeks 1–3); Build (weeks 4–6); Peak (weeks 7–9); Peak &amp; Test (weeks 9); Reset Week (weeks 10)",
  "weeklyStructure": [
    {
      "day": 1,
      "focus": "Upper A · Strength"
    },
    {
      "day": 2,
      "focus": "Lower A · Squat Strength"
    },
    {
      "day": 3,
      "focus": "Recovery"
    },
    {
      "day": 4,
      "focus": "Upper B · Muscle"
    },
    {
      "day": 5,
      "focus": "Lower B · Hinge &amp; Muscle"
    },
    {
      "day": 6,
      "focus": "Rest"
    },
    {
      "day": 7,
      "focus": "Rest"
    }
  ],
  "phases": [
    {
      "name": "Phase 1 — Foundation",
      "weekStart": 1,
      "weekEnd": 3,
      "focus": "Learn every lift with clean reps. Stop each set with 2–3 good reps left; start near the bottom of each rep range.",
      "days": [
        {
          "day": 1,
          "title": "Upper A · Strength",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Barbell Bench Press",
              "sets": 4,
              "reps": "6",
              "notes": "Heavy, paused on the chest on the first rep · 180 sec rest"
            },
            {
              "name": "Barbell Rows",
              "sets": 4,
              "reps": "8",
              "notes": "Strict: no hip swing · 150 sec rest"
            },
            {
              "name": "Overhead Press",
              "sets": 3,
              "reps": "8",
              "notes": "A1 · superset with Dumbbell Curls · no rest, straight to A2 · Glutes tight, press around the face"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · Supinate at the top · 120 sec rest after A2"
            },
            {
              "name": "Weighted Pull-Ups",
              "sets": 3,
              "reps": "6–8",
              "notes": "Add weight when you hit 8 bodyweight reps · 150 sec rest"
            },
            {
              "name": "Skull Crushers",
              "sets": 2,
              "reps": "8–10",
              "notes": "Elbows still, bar to the forehead · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Lower A · Squat Strength",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Back Squat",
              "sets": 4,
              "reps": "6",
              "notes": "Brace, depth, drive up · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "8",
              "notes": "Hips back, neutral back · 150 sec rest"
            },
            {
              "name": "Walking Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Long steps, torso tall · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "10",
              "notes": "3 s eccentric · 60 sec rest"
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "10–12",
              "notes": "A1 · superset with Hanging Leg Raises · no rest, straight to A2 · Full stretch at the bottom"
            },
            {
              "name": "Hanging Leg Raises",
              "sets": 3,
              "reps": "8",
              "notes": "A2 · Core · legs straight, no swing · 60 sec rest after A2"
            }
          ]
        },
        {
          "day": 3,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Upper B · Muscle",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 4,
              "reps": "10–12",
              "notes": "30° bench, deep stretch · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 4,
              "reps": "10–12",
              "notes": "A1 · superset with Dumbbell Lateral Raises · no rest, straight to A2 · Elbows to the ribs, slow up"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 4,
              "reps": "15",
              "notes": "A2 · Last set: drop the weight and keep going · 90 sec rest after A2"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "10–12",
              "notes": "B1 · superset with Arnold Press · no rest, straight to B2 · Pause at the ribs"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "B2 · Rotate as you press · 90 sec rest after B2"
            },
            {
              "name": "Dumbbell Flyes",
              "sets": 2,
              "reps": "12–15",
              "notes": "C1 · superset with Barbell Curls · no rest, straight to C2 · Slight elbow bend, big stretch"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "12",
              "notes": "C2 · Strict · 60 sec rest after C2"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "12",
              "notes": "Spread the rope at the bottom · 60 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Lower B · Hinge &amp; Muscle",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Deadlift",
              "sets": 3,
              "reps": "5",
              "notes": "Wedge in, bar over mid-foot, push the floor away · 180 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "8–10",
              "notes": "Rear foot on the bench, front shin vertical · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "12–15",
              "notes": "High reps, constant tension · 90 sec rest"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Seated Calf Raises · no rest, straight to A2 · Pause 1 s at lockout"
            },
            {
              "name": "Seated Calf Raises",
              "sets": 3,
              "reps": "15",
              "notes": "A2 · Pause at the bottom · 120 sec rest after A2"
            },
            {
              "name": "Leg Extension",
              "sets": 3,
              "reps": "15",
              "notes": "B1 · superset with Ab Wheel Rollouts · no rest, straight to B2 · Squeeze at the top"
            },
            {
              "name": "Ab Wheel Rollouts",
              "sets": 3,
              "reps": "6–8",
              "notes": "B2 · Core · only as far as the lower back stays neutral · 60 sec rest after B2"
            }
          ]
        },
        {
          "day": 6,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 7,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        }
      ]
    },
    {
      "name": "Phase 2 — Build",
      "weekStart": 4,
      "weekEnd": 6,
      "focus": "Double progression: add reps until every set hits the top of the range, then add weight. More sets on the main lifts.",
      "days": [
        {
          "day": 1,
          "title": "Upper A · Strength",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Barbell Bench Press",
              "sets": 4,
              "reps": "5",
              "notes": "Heavy, paused on the chest on the first rep · 180 sec rest"
            },
            {
              "name": "Barbell Rows",
              "sets": 4,
              "reps": "6",
              "notes": "Strict: no hip swing · 150 sec rest"
            },
            {
              "name": "Overhead Press",
              "sets": 3,
              "reps": "6–8",
              "notes": "A1 · superset with Dumbbell Curls · no rest, straight to A2 · Glutes tight, press around the face"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · Supinate at the top · 120 sec rest after A2"
            },
            {
              "name": "Weighted Pull-Ups",
              "sets": 3,
              "reps": "6",
              "notes": "Add weight when you hit 8 bodyweight reps · 150 sec rest"
            },
            {
              "name": "Skull Crushers",
              "sets": 2,
              "reps": "8–10",
              "notes": "Elbows still, bar to the forehead · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Lower A · Squat Strength",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Back Squat",
              "sets": 4,
              "reps": "5",
              "notes": "Brace, depth, drive up · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "6–8",
              "notes": "Hips back, neutral back · 150 sec rest"
            },
            {
              "name": "Walking Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Long steps, torso tall · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "10",
              "notes": "3 s eccentric · 60 sec rest"
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "10–12",
              "notes": "A1 · superset with Hanging Leg Raises · no rest, straight to A2 · Full stretch at the bottom"
            },
            {
              "name": "Hanging Leg Raises",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · Core · legs straight, no swing · 60 sec rest after A2"
            }
          ]
        },
        {
          "day": 3,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Upper B · Muscle",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 4,
              "reps": "8–12",
              "notes": "30° bench, deep stretch · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 4,
              "reps": "10",
              "notes": "A1 · superset with Dumbbell Lateral Raises · no rest, straight to A2 · Elbows to the ribs, slow up"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 4,
              "reps": "15",
              "notes": "A2 · Last set: drop the weight and keep going · 90 sec rest after A2"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "10–12",
              "notes": "B1 · superset with Arnold Press · no rest, straight to B2 · Pause at the ribs"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "B2 · Rotate as you press · 90 sec rest after B2"
            },
            {
              "name": "Dumbbell Flyes",
              "sets": 2,
              "reps": "12–15",
              "notes": "C1 · superset with Barbell Curls · no rest, straight to C2 · Slight elbow bend, big stretch"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "12",
              "notes": "C2 · Strict · 60 sec rest after C2"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "12",
              "notes": "Spread the rope at the bottom · 60 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Lower B · Hinge &amp; Muscle",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Deadlift",
              "sets": 3,
              "reps": "5",
              "notes": "Wedge in, bar over mid-foot, push the floor away · 180 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "8–10",
              "notes": "Rear foot on the bench, front shin vertical · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "12",
              "notes": "High reps, constant tension · 90 sec rest"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "8–10",
              "notes": "A1 · superset with Seated Calf Raises · no rest, straight to A2 · Pause 1 s at lockout"
            },
            {
              "name": "Seated Calf Raises",
              "sets": 3,
              "reps": "15",
              "notes": "A2 · Pause at the bottom · 120 sec rest after A2"
            },
            {
              "name": "Leg Extension",
              "sets": 3,
              "reps": "15",
              "notes": "B1 · superset with Ab Wheel Rollouts · no rest, straight to B2 · Squeeze at the top"
            },
            {
              "name": "Ab Wheel Rollouts",
              "sets": 3,
              "reps": "8–10",
              "notes": "B2 · Core · only as far as the lower back stays neutral · 60 sec rest after B2"
            }
          ]
        },
        {
          "day": 6,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 7,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        }
      ]
    },
    {
      "name": "Phase 3 — Peak",
      "weekStart": 7,
      "weekEnd": 9,
      "focus": "Heaviest phase: lower reps on the main lifts, last sets of isolation work close to failure (0–1 left).",
      "days": [
        {
          "day": 1,
          "title": "Upper A · Strength",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Barbell Bench Press",
              "sets": 5,
              "reps": "3–5",
              "notes": "Heavy, paused on the chest on the first rep · 180 sec rest"
            },
            {
              "name": "Barbell Rows",
              "sets": 4,
              "reps": "6",
              "notes": "Strict: no hip swing · 150 sec rest"
            },
            {
              "name": "Overhead Press",
              "sets": 3,
              "reps": "6",
              "notes": "Glutes tight, press around the face · 150 sec rest"
            },
            {
              "name": "Weighted Pull-Ups",
              "sets": 3,
              "reps": "5–6",
              "notes": "Add weight when you hit 8 bodyweight reps · 150 sec rest"
            },
            {
              "name": "Skull Crushers",
              "sets": 2,
              "reps": "8–10",
              "notes": "Elbows still, bar to the forehead · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "10",
              "notes": "Supinate at the top · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Lower A · Squat Strength",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Back Squat",
              "sets": 5,
              "reps": "3–5",
              "notes": "Brace, depth, drive up · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "6",
              "notes": "Hips back, neutral back · 150 sec rest"
            },
            {
              "name": "Walking Lunges",
              "sets": 2,
              "reps": "8",
              "notes": "Long steps, torso tall · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "8–10",
              "notes": "3 s eccentric · 60 sec rest"
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "10–12",
              "notes": "A1 · superset with Hanging Leg Raises · no rest, straight to A2 · Full stretch at the bottom"
            },
            {
              "name": "Hanging Leg Raises",
              "sets": 3,
              "reps": "12",
              "notes": "A2 · Core · legs straight, no swing · 60 sec rest after A2"
            }
          ]
        },
        {
          "day": 3,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Upper B · Muscle",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 4,
              "reps": "8–10",
              "notes": "30° bench, deep stretch · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 4,
              "reps": "8–10",
              "notes": "A1 · superset with Dumbbell Lateral Raises · no rest, straight to A2 · Elbows to the ribs, slow up"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 4,
              "reps": "15",
              "notes": "A2 · Last set: drop the weight and keep going · 90 sec rest after A2"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "10–12",
              "notes": "B1 · superset with Arnold Press · no rest, straight to B2 · Pause at the ribs"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "B2 · Rotate as you press · 90 sec rest after B2"
            },
            {
              "name": "Dumbbell Flyes",
              "sets": 2,
              "reps": "12–15",
              "notes": "C1 · superset with Barbell Curls · no rest, straight to C2 · Slight elbow bend, big stretch"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "12",
              "notes": "C2 · Strict · 60 sec rest after C2"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "12",
              "notes": "Spread the rope at the bottom · 60 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Lower B · Hinge &amp; Muscle",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Deadlift",
              "sets": 4,
              "reps": "3",
              "notes": "Wedge in, bar over mid-foot, push the floor away · 180 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "8",
              "notes": "Rear foot on the bench, front shin vertical · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "High reps, constant tension · 90 sec rest"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "8",
              "notes": "A1 · superset with Seated Calf Raises · no rest, straight to A2 · Pause 1 s at lockout"
            },
            {
              "name": "Seated Calf Raises",
              "sets": 3,
              "reps": "15",
              "notes": "A2 · Pause at the bottom · 120 sec rest after A2"
            },
            {
              "name": "Leg Extension",
              "sets": 3,
              "reps": "15",
              "notes": "B1 · superset with Ab Wheel Rollouts · no rest, straight to B2 · Squeeze at the top"
            },
            {
              "name": "Ab Wheel Rollouts",
              "sets": 3,
              "reps": "10–12",
              "notes": "B2 · Core · only as far as the lower back stays neutral · 60 sec rest after B2"
            }
          ]
        },
        {
          "day": 6,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 7,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        }
      ]
    },
    {
      "name": "Phase 3 — Peak &amp; Test",
      "weekStart": 9,
      "weekEnd": 9,
      "focus": "Taper, test your Code9 benchmarks and finish strong.",
      "days": [
        {
          "day": 1,
          "title": "Upper A · Strength",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Benchmark · Bench Press 5RM",
              "sets": 1,
              "reps": "5",
              "notes": "Heaviest clean set of 5 with a spotter or safety bars. Log the weight."
            },
            {
              "name": "Barbell Bench Press",
              "sets": 4,
              "reps": "3–5",
              "notes": "Heavy, paused on the chest on the first rep · 180 sec rest"
            },
            {
              "name": "Barbell Rows",
              "sets": 3,
              "reps": "6",
              "notes": "Strict: no hip swing · 150 sec rest"
            },
            {
              "name": "Overhead Press",
              "sets": 3,
              "reps": "6",
              "notes": "Glutes tight, press around the face · 150 sec rest"
            },
            {
              "name": "Weighted Pull-Ups",
              "sets": 3,
              "reps": "5–6",
              "notes": "Add weight when you hit 8 bodyweight reps · 150 sec rest"
            },
            {
              "name": "Skull Crushers",
              "sets": 2,
              "reps": "8–10",
              "notes": "Elbows still, bar to the forehead · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "10",
              "notes": "Supinate at the top · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Lower A · Squat Strength",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Benchmark · Back Squat 5RM",
              "sets": 1,
              "reps": "5",
              "notes": "Heaviest clean set of 5 to depth. Log the weight."
            },
            {
              "name": "Back Squat",
              "sets": 4,
              "reps": "3–5",
              "notes": "Brace, depth, drive up · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 2,
              "reps": "6",
              "notes": "Hips back, neutral back · 150 sec rest"
            },
            {
              "name": "Walking Lunges",
              "sets": 2,
              "reps": "8",
              "notes": "Long steps, torso tall · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "8–10",
              "notes": "3 s eccentric · 60 sec rest"
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "10–12",
              "notes": "Full stretch at the bottom · 60 sec rest"
            },
            {
              "name": "Hanging Leg Raises",
              "sets": 3,
              "reps": "12",
              "notes": "Core · legs straight, no swing · 60 sec rest"
            }
          ]
        },
        {
          "day": 3,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Upper B · Muscle",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Benchmark · Pull-Up Max",
              "sets": 1,
              "reps": "Max",
              "notes": "Strict bodyweight reps from a dead hang. Log the reps."
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "30° bench, deep stretch · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "8–10",
              "notes": "Elbows to the ribs, slow up · 90 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "10–12",
              "notes": "Pause at the ribs · 90 sec rest"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "Rotate as you press · 90 sec rest"
            },
            {
              "name": "Dumbbell Flyes",
              "sets": 2,
              "reps": "12–15",
              "notes": "Slight elbow bend, big stretch · 60 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 3,
              "reps": "15",
              "notes": "Last set: drop the weight and keep going · 60 sec rest"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "12",
              "notes": "Spread the rope at the bottom · 60 sec rest"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "12",
              "notes": "Strict · 60 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Lower B · Hinge &amp; Muscle",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Benchmark · Deadlift 5RM",
              "sets": 1,
              "reps": "5",
              "notes": "Heaviest clean set of 5, neutral back on every rep. Log the weight."
            },
            {
              "name": "Deadlift",
              "sets": 3,
              "reps": "3",
              "notes": "Wedge in, bar over mid-foot, push the floor away · 180 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8",
              "notes": "Rear foot on the bench, front shin vertical · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "High reps, constant tension · 90 sec rest"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "8",
              "notes": "Pause 1 s at lockout · 120 sec rest"
            },
            {
              "name": "Leg Extension",
              "sets": 2,
              "reps": "15",
              "notes": "Squeeze at the top · 60 sec rest"
            },
            {
              "name": "Seated Calf Raises",
              "sets": 3,
              "reps": "15",
              "notes": "Pause at the bottom · 60 sec rest"
            },
            {
              "name": "Ab Wheel Rollouts",
              "sets": 3,
              "reps": "10–12",
              "notes": "Core · only as far as the lower back stays neutral · 60 sec rest"
            }
          ]
        },
        {
          "day": 6,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 7,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        }
      ]
    },
    {
      "name": "Phase + — Reset Week",
      "weekStart": 10,
      "weekEnd": 10,
      "focus": "Deload: half the volume, lighter weights, more recovery.",
      "days": [
        {
          "day": 1,
          "title": "Upper A · Strength",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Barbell Bench Press",
              "sets": 2,
              "reps": "6",
              "notes": "Reset · ~60% of your usual weight · Heavy, paused on the chest on the first rep · 180 sec rest"
            },
            {
              "name": "Barbell Rows",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Strict: no hip swing · 150 sec rest"
            },
            {
              "name": "Overhead Press",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Glutes tight, press around the face · 150 sec rest"
            },
            {
              "name": "Weighted Pull-Ups",
              "sets": 2,
              "reps": "6–8",
              "notes": "Reset · ~60% of your usual weight · Add weight when you hit 8 bodyweight reps · 150 sec rest"
            },
            {
              "name": "Skull Crushers",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · Elbows still, bar to the forehead · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Supinate at the top · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Lower A · Squat Strength",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Back Squat",
              "sets": 2,
              "reps": "6",
              "notes": "Reset · ~60% of your usual weight · Brace, depth, drive up · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Hips back, neutral back · 150 sec rest"
            },
            {
              "name": "Walking Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Long steps, torso tall · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · 3 s eccentric · 60 sec rest"
            },
            {
              "name": "Standing Calf Raises",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Full stretch at the bottom · 60 sec rest"
            },
            {
              "name": "Hanging Leg Raises",
              "sets": 1,
              "reps": "8",
              "notes": "Core · legs straight, no swing · 60 sec rest"
            }
          ]
        },
        {
          "day": 3,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Upper B · Muscle",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · 30° bench, deep stretch · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Elbows to the ribs, slow up · 90 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Pause at the ribs · 90 sec rest"
            },
            {
              "name": "Arnold Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Rotate as you press · 90 sec rest"
            },
            {
              "name": "Dumbbell Flyes",
              "sets": 2,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight · Slight elbow bend, big stretch · 60 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "15",
              "notes": "Reset · ~60% of your usual weight · Last set: drop the weight and keep going · 60 sec rest"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "12",
              "notes": "Reset · ~60% of your usual weight · Spread the rope at the bottom · 60 sec rest"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "12",
              "notes": "Reset · ~60% of your usual weight · Strict · 60 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Active Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 6,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 7,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        }
      ]
    }
  ]
};
