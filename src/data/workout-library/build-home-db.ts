import type { Program } from "./types";

export const buildHomeDb: Program = {
  "meta": {
    "id": "build-home-db",
    "title": "Home Dumbbell Build",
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
      "focus": "Upper A · Press &amp; Row"
    },
    {
      "day": 2,
      "focus": "Lower A · Squat &amp; Hinge"
    },
    {
      "day": 3,
      "focus": "Recovery"
    },
    {
      "day": 4,
      "focus": "Upper B · Incline, Pull &amp; Core"
    },
    {
      "day": 5,
      "focus": "Lower B · Lunge &amp; Glutes"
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
          "title": "Upper A · Press &amp; Row",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 4,
              "reps": "10–12",
              "notes": "On a bench or the floor, 2 s down · 90 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 4,
              "reps": "10",
              "notes": "A1 · superset with Dumbbell Lateral Raises · no rest, straight to A2 · Hand on a bench or chair · each arm",
              "perSide": true
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 4,
              "reps": "12–15",
              "notes": "A2 · Slow down, 3 s · 60 sec rest after A2"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "10",
              "notes": "Ribs down · 90 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 3,
              "reps": "10–12",
              "notes": "B1 · superset with Overhead Tricep Extension · no rest, straight to B2 · No swing"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 3,
              "reps": "10–12",
              "notes": "B2 · One dumbbell, both hands · 45 sec rest after B2"
            }
          ]
        },
        {
          "day": 2,
          "title": "Lower A · Squat &amp; Hinge",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Goblet Squat",
              "sets": 4,
              "reps": "10–12",
              "notes": "Heaviest dumbbell, 3 s down · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 4,
              "reps": "10",
              "notes": "Hips back, 3 s down · 90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "8",
              "notes": "A1 · superset with Dead Bug · no rest, straight to A2 · Rear foot on a chair or sofa · each leg",
              "perSide": true
            },
            {
              "name": "Dead Bug",
              "sets": 3,
              "reps": "8",
              "notes": "A2 · Core · lower back pressed down · each side · 60 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Single-Leg Glute Bridge",
              "sets": 3,
              "reps": "10",
              "notes": "B1 · superset with Standing Calf Raises · no rest, straight to B2 · Pause at the top · each leg",
              "perSide": true
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "15",
              "notes": "B2 · On a step, one leg at a time when easy · 45 sec rest after B2"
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
          "title": "Upper B · Incline, Pull &amp; Core",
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
              "reps": "10",
              "notes": "Bench propped up, or feet-elevated floor press · 90 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 4,
              "reps": "Max",
              "notes": "A1 · superset with Arnold Press · no rest, straight to A2 · Doorway bar — or band rows if you don’t have one"
            },
            {
              "name": "Arnold Press",
              "sets": 4,
              "reps": "10–12",
              "notes": "A2 · Rotate as you press · 90 sec rest after A2"
            },
            {
              "name": "Dumbbell Flyes",
              "sets": 3,
              "reps": "12–15",
              "notes": "B1 · superset with Renegade Rows · no rest, straight to B2 · Big stretch"
            },
            {
              "name": "Renegade Rows",
              "sets": 3,
              "reps": "6",
              "notes": "B2 · Core · hips square · each arm · 60 sec rest after B2",
              "perSide": true
            },
            {
              "name": "Push-Ups",
              "sets": 2,
              "reps": "Max",
              "notes": "Finisher: as many clean reps as possible · 60 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Lower B · Lunge &amp; Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 4,
              "reps": "8",
              "notes": "Step back, long stride · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Dumbbell Hip Thrust",
              "sets": 4,
              "reps": "12",
              "notes": "Shoulders on the sofa or bench, pause at the top · 60 sec rest"
            },
            {
              "name": "Sumo Squat",
              "sets": 3,
              "reps": "12",
              "notes": "One heavy dumbbell, wide stance, 3 s down · 60 sec rest"
            },
            {
              "name": "Single-Leg Romanian Deadlift",
              "sets": 3,
              "reps": "8",
              "notes": "Hold a wall for balance at first · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Side Plank · no rest, straight to A2 · Knee-height step, dumbbells in hand · each leg",
              "perSide": true
            },
            {
              "name": "Side Plank",
              "sets": 3,
              "reps": "25 s",
              "notes": "A2 · Core · each side · 60 sec rest after A2",
              "perSide": true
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
          "title": "Upper A · Press &amp; Row",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 4,
              "reps": "8–12",
              "notes": "On a bench or the floor, 2 s down · 90 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 4,
              "reps": "10–12",
              "notes": "A1 · superset with Dumbbell Lateral Raises · no rest, straight to A2 · Hand on a bench or chair · each arm",
              "perSide": true
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 4,
              "reps": "12–15",
              "notes": "A2 · Slow down, 3 s · 60 sec rest after A2"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8–12",
              "notes": "Ribs down · 90 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 3,
              "reps": "10–12",
              "notes": "B1 · superset with Overhead Tricep Extension · no rest, straight to B2 · No swing"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 3,
              "reps": "10–12",
              "notes": "B2 · One dumbbell, both hands · 45 sec rest after B2"
            }
          ]
        },
        {
          "day": 2,
          "title": "Lower A · Squat &amp; Hinge",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Goblet Squat",
              "sets": 4,
              "reps": "10",
              "notes": "Heaviest dumbbell, 3 s down · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 4,
              "reps": "10–12",
              "notes": "Hips back, 3 s down · 90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Dead Bug · no rest, straight to A2 · Rear foot on a chair or sofa · each leg",
              "perSide": true
            },
            {
              "name": "Dead Bug",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · Core · lower back pressed down · each side · 60 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Single-Leg Glute Bridge",
              "sets": 3,
              "reps": "12",
              "notes": "B1 · superset with Standing Calf Raises · no rest, straight to B2 · Pause at the top · each leg",
              "perSide": true
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "15",
              "notes": "B2 · On a step, one leg at a time when easy · 45 sec rest after B2"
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
          "title": "Upper B · Incline, Pull &amp; Core",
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
              "notes": "Bench propped up, or feet-elevated floor press · 90 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 4,
              "reps": "Max",
              "notes": "A1 · superset with Arnold Press · no rest, straight to A2 · Doorway bar — or band rows if you don’t have one"
            },
            {
              "name": "Arnold Press",
              "sets": 4,
              "reps": "10–12",
              "notes": "A2 · Rotate as you press · 90 sec rest after A2"
            },
            {
              "name": "Dumbbell Flyes",
              "sets": 3,
              "reps": "12–15",
              "notes": "B1 · superset with Renegade Rows · no rest, straight to B2 · Big stretch"
            },
            {
              "name": "Renegade Rows",
              "sets": 3,
              "reps": "8",
              "notes": "B2 · Core · hips square · each arm · 60 sec rest after B2",
              "perSide": true
            },
            {
              "name": "Push-Ups",
              "sets": 2,
              "reps": "Max",
              "notes": "Finisher: as many clean reps as possible · 60 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Lower B · Lunge &amp; Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 4,
              "reps": "10",
              "notes": "Step back, long stride · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Dumbbell Hip Thrust",
              "sets": 4,
              "reps": "12–15",
              "notes": "Shoulders on the sofa or bench, pause at the top · 60 sec rest"
            },
            {
              "name": "Sumo Squat",
              "sets": 3,
              "reps": "12",
              "notes": "One heavy dumbbell, wide stance, 3 s down · 60 sec rest"
            },
            {
              "name": "Single-Leg Romanian Deadlift",
              "sets": 3,
              "reps": "10",
              "notes": "Hold a wall for balance at first · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Side Plank · no rest, straight to A2 · Knee-height step, dumbbells in hand · each leg",
              "perSide": true
            },
            {
              "name": "Side Plank",
              "sets": 3,
              "reps": "35 s",
              "notes": "A2 · Core · each side · 60 sec rest after A2",
              "perSide": true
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
          "title": "Upper A · Press &amp; Row",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 4,
              "reps": "8–10",
              "notes": "On a bench or the floor, 2 s down · 90 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 4,
              "reps": "8–10",
              "notes": "A1 · superset with Dumbbell Lateral Raises · no rest, straight to A2 · Hand on a bench or chair · each arm",
              "perSide": true
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 4,
              "reps": "12–15",
              "notes": "A2 · Slow down, 3 s · 60 sec rest after A2"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "Ribs down · 90 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 3,
              "reps": "10–12",
              "notes": "B1 · superset with Overhead Tricep Extension · no rest, straight to B2 · No swing"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 3,
              "reps": "10–12",
              "notes": "B2 · One dumbbell, both hands · 45 sec rest after B2"
            }
          ]
        },
        {
          "day": 2,
          "title": "Lower A · Squat &amp; Hinge",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Goblet Squat",
              "sets": 4,
              "reps": "8–10",
              "notes": "Heaviest dumbbell, 3 s down · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 4,
              "reps": "8–10",
              "notes": "Hips back, 3 s down · 90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "10–12",
              "notes": "A1 · superset with Dead Bug · no rest, straight to A2 · Rear foot on a chair or sofa · each leg",
              "perSide": true
            },
            {
              "name": "Dead Bug",
              "sets": 3,
              "reps": "12",
              "notes": "A2 · Core · lower back pressed down · each side · 60 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Single-Leg Glute Bridge",
              "sets": 3,
              "reps": "12–15",
              "notes": "B1 · superset with Standing Calf Raises · no rest, straight to B2 · Pause at the top · each leg",
              "perSide": true
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "15",
              "notes": "B2 · On a step, one leg at a time when easy · 45 sec rest after B2"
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
          "title": "Upper B · Incline, Pull &amp; Core",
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
              "notes": "Bench propped up, or feet-elevated floor press · 90 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 4,
              "reps": "Max",
              "notes": "A1 · superset with Arnold Press · no rest, straight to A2 · Doorway bar — or band rows if you don’t have one"
            },
            {
              "name": "Arnold Press",
              "sets": 4,
              "reps": "10–12",
              "notes": "A2 · Rotate as you press · 90 sec rest after A2"
            },
            {
              "name": "Dumbbell Flyes",
              "sets": 3,
              "reps": "12–15",
              "notes": "B1 · superset with Renegade Rows · no rest, straight to B2 · Big stretch"
            },
            {
              "name": "Renegade Rows",
              "sets": 3,
              "reps": "10",
              "notes": "B2 · Core · hips square · each arm · 60 sec rest after B2",
              "perSide": true
            },
            {
              "name": "Push-Ups",
              "sets": 2,
              "reps": "Max",
              "notes": "Finisher: as many clean reps as possible · 60 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Lower B · Lunge &amp; Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 4,
              "reps": "10–12",
              "notes": "Step back, long stride · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Dumbbell Hip Thrust",
              "sets": 4,
              "reps": "10–12",
              "notes": "Shoulders on the sofa or bench, pause at the top · 60 sec rest"
            },
            {
              "name": "Sumo Squat",
              "sets": 3,
              "reps": "12",
              "notes": "One heavy dumbbell, wide stance, 3 s down · 60 sec rest"
            },
            {
              "name": "Single-Leg Romanian Deadlift",
              "sets": 3,
              "reps": "10",
              "notes": "Hold a wall for balance at first · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Side Plank · no rest, straight to A2 · Knee-height step, dumbbells in hand · each leg",
              "perSide": true
            },
            {
              "name": "Side Plank",
              "sets": 3,
              "reps": "45 s",
              "notes": "A2 · Core · each side · 60 sec rest after A2",
              "perSide": true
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
          "title": "Upper A · Press &amp; Row",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Benchmark · Push-Up Max",
              "sets": 1,
              "reps": "Max",
              "notes": "Chest to fist height, body in one line. Log the reps."
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "On a bench or the floor, 2 s down · 90 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "8–10",
              "notes": "Hand on a bench or chair · each arm · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "Ribs down · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 3,
              "reps": "12–15",
              "notes": "Slow down, 3 s · 45 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 3,
              "reps": "10–12",
              "notes": "No swing · 45 sec rest"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 3,
              "reps": "10–12",
              "notes": "One dumbbell, both hands · 45 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Lower A · Squat &amp; Hinge",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Benchmark · Goblet Squat 12RM",
              "sets": 1,
              "reps": "12",
              "notes": "Heaviest dumbbell you have for 12 clean reps (or reps with your heaviest). Log weight and reps."
            },
            {
              "name": "Goblet Squat",
              "sets": 3,
              "reps": "8–10",
              "notes": "Heaviest dumbbell, 3 s down · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 3,
              "reps": "8–10",
              "notes": "Hips back, 3 s down · 90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "10–12",
              "notes": "Rear foot on a chair or sofa · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Single-Leg Glute Bridge",
              "sets": 3,
              "reps": "12–15",
              "notes": "Pause at the top · each leg · 45 sec rest",
              "perSide": true
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "15",
              "notes": "On a step, one leg at a time when easy · 45 sec rest"
            },
            {
              "name": "Dead Bug",
              "sets": 3,
              "reps": "12",
              "notes": "Core · lower back pressed down · each side · 45 sec rest",
              "perSide": true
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
          "title": "Upper B · Incline, Pull &amp; Core",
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
              "sets": 3,
              "reps": "8–10",
              "notes": "Bench propped up, or feet-elevated floor press · 90 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 3,
              "reps": "Max",
              "notes": "A1 · superset with Arnold Press · no rest, straight to A2 · Doorway bar — or band rows if you don’t have one"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "A2 · Rotate as you press · 90 sec rest after A2"
            },
            {
              "name": "Dumbbell Flyes",
              "sets": 3,
              "reps": "12–15",
              "notes": "B1 · superset with Renegade Rows · no rest, straight to B2 · Big stretch"
            },
            {
              "name": "Renegade Rows",
              "sets": 3,
              "reps": "10",
              "notes": "B2 · Core · hips square · each arm · 60 sec rest after B2",
              "perSide": true
            },
            {
              "name": "Push-Ups",
              "sets": 2,
              "reps": "Max",
              "notes": "Finisher: as many clean reps as possible · 60 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Lower B · Lunge &amp; Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Benchmark · Plank Hold",
              "sets": 1,
              "reps": "Max s",
              "notes": "Perfect form — stop when the hips sag. Log the time."
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 3,
              "reps": "10–12",
              "notes": "Step back, long stride · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Dumbbell Hip Thrust",
              "sets": 3,
              "reps": "10–12",
              "notes": "Shoulders on the sofa or bench, pause at the top · 60 sec rest"
            },
            {
              "name": "Sumo Squat",
              "sets": 3,
              "reps": "12",
              "notes": "One heavy dumbbell, wide stance, 3 s down · 60 sec rest"
            },
            {
              "name": "Single-Leg Romanian Deadlift",
              "sets": 3,
              "reps": "10",
              "notes": "Hold a wall for balance at first · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 3,
              "reps": "10",
              "notes": "Knee-height step, dumbbells in hand · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Side Plank",
              "sets": 3,
              "reps": "45 s",
              "notes": "Core · each side · 45 sec rest",
              "perSide": true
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
          "title": "Upper A · Press &amp; Row",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · On a bench or the floor, 2 s down · 90 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Hand on a bench or chair · each arm · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Ribs down · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight · Slow down, 3 s · 45 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · No swing · 45 sec rest"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · One dumbbell, both hands · 45 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Lower A · Squat &amp; Hinge",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Goblet Squat",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Heaviest dumbbell, 3 s down · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Hips back, 3 s down · 90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Rear foot on a chair or sofa · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Single-Leg Glute Bridge",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Pause at the top · each leg · 45 sec rest",
              "perSide": true
            },
            {
              "name": "Standing Calf Raises",
              "sets": 2,
              "reps": "15",
              "notes": "Reset · ~60% of your usual weight · On a step, one leg at a time when easy · 45 sec rest"
            },
            {
              "name": "Dead Bug",
              "sets": 1,
              "reps": "8",
              "notes": "Core · lower back pressed down · each side · 45 sec rest",
              "perSide": true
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
          "title": "Upper B · Incline, Pull &amp; Core",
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
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Bench propped up, or feet-elevated floor press · 90 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 2,
              "reps": "Max",
              "notes": "Reset · ~60% of your usual weight · Doorway bar — or band rows if you don’t have one · 90 sec rest"
            },
            {
              "name": "Arnold Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Rotate as you press · 60 sec rest"
            },
            {
              "name": "Dumbbell Flyes",
              "sets": 2,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight · Big stretch · 45 sec rest"
            },
            {
              "name": "Renegade Rows",
              "sets": 1,
              "reps": "6",
              "notes": "Core · hips square · each arm · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Push-Ups",
              "sets": 2,
              "reps": "Max",
              "notes": "Reset · ~60% of your usual weight · Finisher: as many clean reps as possible · 60 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Lower B · Lunge &amp; Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Step back, long stride · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Dumbbell Hip Thrust",
              "sets": 2,
              "reps": "12",
              "notes": "Reset · ~60% of your usual weight · Shoulders on the sofa or bench, pause at the top · 60 sec rest"
            },
            {
              "name": "Sumo Squat",
              "sets": 2,
              "reps": "12",
              "notes": "Reset · ~60% of your usual weight · One heavy dumbbell, wide stance, 3 s down · 60 sec rest"
            },
            {
              "name": "Single-Leg Romanian Deadlift",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Hold a wall for balance at first · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Knee-height step, dumbbells in hand · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Side Plank",
              "sets": 1,
              "reps": "25 s",
              "notes": "Core · each side · 45 sec rest",
              "perSide": true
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
    }
  ]
};
