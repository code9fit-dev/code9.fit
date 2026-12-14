import type { Program } from "./types";

export const buildAthletic: Program = {
  "meta": {
    "id": "build-athletic",
    "title": "Athletic Build",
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
    "daysPerWeek": 5,
    "refined": false,
    "purchasable": true
  },
  "focus": "Learn every lift with clean reps. Stop each set with 2–3 good reps left; start near the bottom of each rep range.",
  "goalStatement": "Learn every lift with clean reps. Stop each set with 2–3 good reps left; start near the bottom of each rep range.",
  "overview": "Foundation (weeks 1–3); Build (weeks 4–6); Peak (weeks 7–9); Peak &amp; Test (weeks 9); Reset Week (weeks 10)",
  "weeklyStructure": [
    {
      "day": 1,
      "focus": "Lower Power · Jump, Squat &amp; Rotate"
    },
    {
      "day": 2,
      "focus": "Upper Power · Throw, Press &amp; Pull"
    },
    {
      "day": 3,
      "focus": "Recovery"
    },
    {
      "day": 4,
      "focus": "Lower Strength · Swing, Single-Leg &amp; Spiral"
    },
    {
      "day": 5,
      "focus": "Upper Build · Snatch, Muscle &amp; Get-Up"
    },
    {
      "day": 6,
      "focus": "Engine · Sled, Ropes &amp; Bike (optional)"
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
          "title": "Lower Power · Jump, Squat &amp; Rotate",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Box Jumps",
              "sets": 3,
              "reps": "3",
              "notes": "Explode up, land soft and quiet, step down · 90 sec rest"
            },
            {
              "name": "Back Squat",
              "sets": 4,
              "reps": "8",
              "notes": "Brace, depth, fast out of the bottom · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "10",
              "notes": "Hips back, neutral back · 120 sec rest"
            },
            {
              "name": "Cossack Squats",
              "sets": 3,
              "reps": "6",
              "notes": "Sit deep into one hip, other leg straight with the toes up · each side · hold a plate from phase 2 · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Woodchop",
              "sets": 3,
              "reps": "10",
              "notes": "Core · rotate from the hips and upper back, arms stay long · each side · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Farmer Carry",
              "sets": 3,
              "reps": "30 s",
              "notes": "Core · heavy, tall and fast · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper Power · Throw, Press &amp; Pull",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Medicine Ball Slams",
              "sets": 3,
              "reps": "6",
              "notes": "Full extension overhead, slam hard, alternate the side you slam to · 60 sec rest"
            },
            {
              "name": "Push Press",
              "sets": 4,
              "reps": "6",
              "notes": "Dip and drive with the legs, lock out overhead · 150 sec rest"
            },
            {
              "name": "Weighted Pull-Ups",
              "sets": 4,
              "reps": "6–8",
              "notes": "Add weight once you hit 8 bodyweight reps · 150 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Single-Arm Dumbbell Rows · no rest, straight to A2 · 2 s down, fast up"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · No twisting · each arm · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Russian Twists",
              "sets": 3,
              "reps": "10",
              "notes": "Core · hold a plate, rotate the ribs, not just the arms · each side · 45 sec rest",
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
          "title": "Lower Strength · Swing, Single-Leg &amp; Spiral",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Kettlebell Swings",
              "sets": 3,
              "reps": "12",
              "notes": "Snap the hips, float the bell to chest height · 60 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "8–10",
              "notes": "Rear foot on the bench · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "10",
              "notes": "Pause at lockout · 120 sec rest"
            },
            {
              "name": "Rotational Lunges",
              "sets": 2,
              "reps": "8",
              "notes": "Step forward, rotate over the front leg with a light plate · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "10–12",
              "notes": "3 s eccentric · 60 sec rest"
            },
            {
              "name": "Side Plank Rotations",
              "sets": 3,
              "reps": "6",
              "notes": "Core · reach under and open up, hips stay high · each side · 45 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper Build · Snatch, Muscle &amp; Get-Up",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Single-Arm Dumbbell Snatch",
              "sets": 3,
              "reps": "5",
              "notes": "From the floor to overhead in one fast pull · each arm · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "A1 · superset with Lat Pulldown · no rest, straight to A2 · 30° bench"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "10–12",
              "notes": "A2 · Elbows to the ribs · 90 sec rest after A2"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10",
              "notes": "B1 · superset with Renegade Rows · no rest, straight to B2 · Rotate as you press"
            },
            {
              "name": "Renegade Rows",
              "sets": 3,
              "reps": "6",
              "notes": "B2 · Core · feet wide, hips square, no rocking · each arm · 90 sec rest after B2",
              "perSide": true
            },
            {
              "name": "Turkish Get-Up",
              "sets": 2,
              "reps": "1",
              "notes": "Core · slow, eyes on the bell · each side · 60 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 6,
          "title": "Engine · Sled, Ropes &amp; Bike (optional)",
          "type": "cardio",
          "exercises": [
            {
              "name": "Sled Push",
              "sets": 5,
              "reps": "20 s",
              "notes": "Low hips, drive through the balls of the feet · 60 sec rest"
            },
            {
              "name": "Battle Ropes",
              "sets": 5,
              "reps": "20 s",
              "notes": "Alternate waves, stay low · 40 sec rest"
            },
            {
              "name": "Air Bike Sprints",
              "sets": 4,
              "reps": "15 s",
              "notes": "Hard but repeatable · 45 sec rest"
            }
          ]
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
          "title": "Lower Power · Jump, Squat &amp; Rotate",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Box Jumps",
              "sets": 4,
              "reps": "3",
              "notes": "Explode up, land soft and quiet, step down · 90 sec rest"
            },
            {
              "name": "Back Squat",
              "sets": 4,
              "reps": "6",
              "notes": "Brace, depth, fast out of the bottom · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "8",
              "notes": "Hips back, neutral back · 120 sec rest"
            },
            {
              "name": "Cossack Squats",
              "sets": 3,
              "reps": "8",
              "notes": "Sit deep into one hip, other leg straight with the toes up · each side · hold a plate from phase 2 · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Woodchop",
              "sets": 3,
              "reps": "10",
              "notes": "Core · rotate from the hips and upper back, arms stay long · each side · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Farmer Carry",
              "sets": 3,
              "reps": "40 s",
              "notes": "Core · heavy, tall and fast · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper Power · Throw, Press &amp; Pull",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Medicine Ball Slams",
              "sets": 4,
              "reps": "6",
              "notes": "Full extension overhead, slam hard, alternate the side you slam to · 60 sec rest"
            },
            {
              "name": "Push Press",
              "sets": 4,
              "reps": "5",
              "notes": "Dip and drive with the legs, lock out overhead · 150 sec rest"
            },
            {
              "name": "Weighted Pull-Ups",
              "sets": 4,
              "reps": "6",
              "notes": "Add weight once you hit 8 bodyweight reps · 150 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "A1 · superset with Single-Arm Dumbbell Rows · no rest, straight to A2 · 2 s down, fast up"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · No twisting · each arm · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Russian Twists",
              "sets": 3,
              "reps": "12",
              "notes": "Core · hold a plate, rotate the ribs, not just the arms · each side · 45 sec rest",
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
          "title": "Lower Strength · Swing, Single-Leg &amp; Spiral",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Kettlebell Swings",
              "sets": 4,
              "reps": "15",
              "notes": "Snap the hips, float the bell to chest height · 60 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "8",
              "notes": "Rear foot on the bench · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "8",
              "notes": "Pause at lockout · 120 sec rest"
            },
            {
              "name": "Rotational Lunges",
              "sets": 2,
              "reps": "8",
              "notes": "Step forward, rotate over the front leg with a light plate · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "10–12",
              "notes": "3 s eccentric · 60 sec rest"
            },
            {
              "name": "Side Plank Rotations",
              "sets": 3,
              "reps": "8",
              "notes": "Core · reach under and open up, hips stay high · each side · 45 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper Build · Snatch, Muscle &amp; Get-Up",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Single-Arm Dumbbell Snatch",
              "sets": 4,
              "reps": "5",
              "notes": "From the floor to overhead in one fast pull · each arm · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Lat Pulldown · no rest, straight to A2 · 30° bench"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · Elbows to the ribs · 90 sec rest after A2"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10",
              "notes": "B1 · superset with Renegade Rows · no rest, straight to B2 · Rotate as you press"
            },
            {
              "name": "Renegade Rows",
              "sets": 3,
              "reps": "8",
              "notes": "B2 · Core · feet wide, hips square, no rocking · each arm · 90 sec rest after B2",
              "perSide": true
            },
            {
              "name": "Turkish Get-Up",
              "sets": 2,
              "reps": "2",
              "notes": "Core · slow, eyes on the bell · each side · 60 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 6,
          "title": "Engine · Sled, Ropes &amp; Bike (optional)",
          "type": "cardio",
          "exercises": [
            {
              "name": "Sled Push",
              "sets": 6,
              "reps": "20 s",
              "notes": "Low hips, drive through the balls of the feet · 60 sec rest"
            },
            {
              "name": "Battle Ropes",
              "sets": 6,
              "reps": "20 s",
              "notes": "Alternate waves, stay low · 40 sec rest"
            },
            {
              "name": "Air Bike Sprints",
              "sets": 5,
              "reps": "15 s",
              "notes": "Hard but repeatable · 45 sec rest"
            }
          ]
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
          "title": "Lower Power · Jump, Squat &amp; Rotate",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Box Jumps",
              "sets": 5,
              "reps": "3",
              "notes": "Explode up, land soft and quiet, step down · 90 sec rest"
            },
            {
              "name": "Back Squat",
              "sets": 4,
              "reps": "5",
              "notes": "Brace, depth, fast out of the bottom · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "6–8",
              "notes": "Hips back, neutral back · 120 sec rest"
            },
            {
              "name": "Cossack Squats",
              "sets": 3,
              "reps": "8",
              "notes": "Sit deep into one hip, other leg straight with the toes up · each side · hold a plate from phase 2 · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Woodchop",
              "sets": 3,
              "reps": "12",
              "notes": "Core · rotate from the hips and upper back, arms stay long · each side · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Farmer Carry",
              "sets": 3,
              "reps": "45 s",
              "notes": "Core · heavy, tall and fast · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper Power · Throw, Press &amp; Pull",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Medicine Ball Slams",
              "sets": 4,
              "reps": "6",
              "notes": "Full extension overhead, slam hard, alternate the side you slam to · 60 sec rest"
            },
            {
              "name": "Push Press",
              "sets": 4,
              "reps": "4",
              "notes": "Dip and drive with the legs, lock out overhead · 150 sec rest"
            },
            {
              "name": "Weighted Pull-Ups",
              "sets": 4,
              "reps": "5",
              "notes": "Add weight once you hit 8 bodyweight reps · 150 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "8",
              "notes": "A1 · superset with Single-Arm Dumbbell Rows · no rest, straight to A2 · 2 s down, fast up"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · No twisting · each arm · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Russian Twists",
              "sets": 3,
              "reps": "15",
              "notes": "Core · hold a plate, rotate the ribs, not just the arms · each side · 45 sec rest",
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
          "title": "Lower Strength · Swing, Single-Leg &amp; Spiral",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Kettlebell Swings",
              "sets": 4,
              "reps": "15",
              "notes": "Snap the hips, float the bell to chest height · 60 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "6–8",
              "notes": "Rear foot on the bench · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "6–8",
              "notes": "Pause at lockout · 120 sec rest"
            },
            {
              "name": "Rotational Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Step forward, rotate over the front leg with a light plate · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "10–12",
              "notes": "3 s eccentric · 60 sec rest"
            },
            {
              "name": "Side Plank Rotations",
              "sets": 3,
              "reps": "10",
              "notes": "Core · reach under and open up, hips stay high · each side · 45 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper Build · Snatch, Muscle &amp; Get-Up",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Single-Arm Dumbbell Snatch",
              "sets": 4,
              "reps": "5",
              "notes": "From the floor to overhead in one fast pull · each arm · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "A1 · superset with Lat Pulldown · no rest, straight to A2 · 30° bench"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "8–10",
              "notes": "A2 · Elbows to the ribs · 90 sec rest after A2"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10",
              "notes": "B1 · superset with Renegade Rows · no rest, straight to B2 · Rotate as you press"
            },
            {
              "name": "Renegade Rows",
              "sets": 3,
              "reps": "8",
              "notes": "B2 · Core · feet wide, hips square, no rocking · each arm · 90 sec rest after B2",
              "perSide": true
            },
            {
              "name": "Turkish Get-Up",
              "sets": 2,
              "reps": "2",
              "notes": "Core · slow, eyes on the bell · each side · 60 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 6,
          "title": "Engine · Sled, Ropes &amp; Bike (optional)",
          "type": "cardio",
          "exercises": [
            {
              "name": "Sled Push",
              "sets": 8,
              "reps": "20 s",
              "notes": "Low hips, drive through the balls of the feet · 60 sec rest"
            },
            {
              "name": "Battle Ropes",
              "sets": 6,
              "reps": "20 s",
              "notes": "Alternate waves, stay low · 40 sec rest"
            },
            {
              "name": "Air Bike Sprints",
              "sets": 6,
              "reps": "15 s",
              "notes": "Hard but repeatable · 45 sec rest"
            }
          ]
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
          "title": "Lower Power · Jump, Squat &amp; Rotate",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Benchmark · Broad Jump",
              "sets": 1,
              "reps": "3",
              "notes": "Best of three standing broad jumps, stick the landing. Log the distance in cm."
            },
            {
              "name": "Box Jumps",
              "sets": 4,
              "reps": "3",
              "notes": "Explode up, land soft and quiet, step down · 90 sec rest"
            },
            {
              "name": "Back Squat",
              "sets": 3,
              "reps": "5",
              "notes": "Brace, depth, fast out of the bottom · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "6–8",
              "notes": "Hips back, neutral back · 120 sec rest"
            },
            {
              "name": "Cossack Squats",
              "sets": 3,
              "reps": "8",
              "notes": "Sit deep into one hip, other leg straight with the toes up · each side · hold a plate from phase 2 · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Woodchop",
              "sets": 3,
              "reps": "12",
              "notes": "Core · rotate from the hips and upper back, arms stay long · each side · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Farmer Carry",
              "sets": 3,
              "reps": "45 s",
              "notes": "Core · heavy, tall and fast · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper Power · Throw, Press &amp; Pull",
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
              "name": "Medicine Ball Slams",
              "sets": 3,
              "reps": "6",
              "notes": "Full extension overhead, slam hard, alternate the side you slam to · 60 sec rest"
            },
            {
              "name": "Push Press",
              "sets": 3,
              "reps": "4",
              "notes": "Dip and drive with the legs, lock out overhead · 150 sec rest"
            },
            {
              "name": "Weighted Pull-Ups",
              "sets": 4,
              "reps": "5",
              "notes": "Add weight once you hit 8 bodyweight reps · 150 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "8",
              "notes": "2 s down, fast up · 90 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "No twisting · each arm · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Russian Twists",
              "sets": 3,
              "reps": "15",
              "notes": "Core · hold a plate, rotate the ribs, not just the arms · each side · 45 sec rest",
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
          "title": "Lower Strength · Swing, Single-Leg &amp; Spiral",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Benchmark · Farmer Carry Hold",
              "sets": 1,
              "reps": "Max s",
              "notes": "Heaviest dumbbells you can hold for 30 s+; carry until your grip slips. Log weight and time."
            },
            {
              "name": "Kettlebell Swings",
              "sets": 3,
              "reps": "15",
              "notes": "Snap the hips, float the bell to chest height · 60 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "6–8",
              "notes": "Rear foot on the bench · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "6–8",
              "notes": "Pause at lockout · 120 sec rest"
            },
            {
              "name": "Rotational Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Step forward, rotate over the front leg with a light plate · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "10–12",
              "notes": "3 s eccentric · 60 sec rest"
            },
            {
              "name": "Side Plank Rotations",
              "sets": 3,
              "reps": "10",
              "notes": "Core · reach under and open up, hips stay high · each side · 45 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper Build · Snatch, Muscle &amp; Get-Up",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Single-Arm Dumbbell Snatch",
              "sets": 3,
              "reps": "5",
              "notes": "From the floor to overhead in one fast pull · each arm · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "A1 · superset with Lat Pulldown · no rest, straight to A2 · 30° bench"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "8–10",
              "notes": "A2 · Elbows to the ribs · 90 sec rest after A2"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10",
              "notes": "B1 · superset with Renegade Rows · no rest, straight to B2 · Rotate as you press"
            },
            {
              "name": "Renegade Rows",
              "sets": 3,
              "reps": "8",
              "notes": "B2 · Core · feet wide, hips square, no rocking · each arm · 90 sec rest after B2",
              "perSide": true
            },
            {
              "name": "Turkish Get-Up",
              "sets": 2,
              "reps": "2",
              "notes": "Core · slow, eyes on the bell · each side · 60 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 6,
          "title": "Engine · Sled, Ropes &amp; Bike (optional)",
          "type": "cardio",
          "exercises": [
            {
              "name": "Sled Push",
              "sets": 8,
              "reps": "20 s",
              "notes": "Low hips, drive through the balls of the feet · 60 sec rest"
            },
            {
              "name": "Battle Ropes",
              "sets": 6,
              "reps": "20 s",
              "notes": "Alternate waves, stay low · 40 sec rest"
            },
            {
              "name": "Air Bike Sprints",
              "sets": 6,
              "reps": "15 s",
              "notes": "Hard but repeatable · 45 sec rest"
            }
          ]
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
          "title": "Lower Power · Jump, Squat &amp; Rotate",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Box Jumps",
              "sets": 2,
              "reps": "3",
              "notes": "Reset · ~60% of your usual weight · Explode up, land soft and quiet, step down · 90 sec rest"
            },
            {
              "name": "Back Squat",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Brace, depth, fast out of the bottom · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Hips back, neutral back · 120 sec rest"
            },
            {
              "name": "Cossack Squats",
              "sets": 2,
              "reps": "6",
              "notes": "Reset · ~60% of your usual weight · Sit deep into one hip, other leg straight with the toes up · each side · hold a plate from phase 2 · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Woodchop",
              "sets": 1,
              "reps": "10",
              "notes": "Core · rotate from the hips and upper back, arms stay long · each side · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Farmer Carry",
              "sets": 1,
              "reps": "30 s",
              "notes": "Core · heavy, tall and fast · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper Power · Throw, Press &amp; Pull",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Medicine Ball Slams",
              "sets": 2,
              "reps": "6",
              "notes": "Reset · ~60% of your usual weight · Full extension overhead, slam hard, alternate the side you slam to · 60 sec rest"
            },
            {
              "name": "Push Press",
              "sets": 2,
              "reps": "6",
              "notes": "Reset · ~60% of your usual weight · Dip and drive with the legs, lock out overhead · 150 sec rest"
            },
            {
              "name": "Weighted Pull-Ups",
              "sets": 2,
              "reps": "6–8",
              "notes": "Reset · ~60% of your usual weight · Add weight once you hit 8 bodyweight reps · 150 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · 2 s down, fast up · 90 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · No twisting · each arm · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Russian Twists",
              "sets": 1,
              "reps": "10",
              "notes": "Core · hold a plate, rotate the ribs, not just the arms · each side · 45 sec rest",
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
          "title": "Lower Strength · Swing, Single-Leg &amp; Spiral",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Kettlebell Swings",
              "sets": 2,
              "reps": "12",
              "notes": "Reset · ~60% of your usual weight · Snap the hips, float the bell to chest height · 60 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · Rear foot on the bench · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Pause at lockout · 120 sec rest"
            },
            {
              "name": "Rotational Lunges",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Step forward, rotate over the front leg with a light plate · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · 3 s eccentric · 60 sec rest"
            },
            {
              "name": "Side Plank Rotations",
              "sets": 1,
              "reps": "6",
              "notes": "Core · reach under and open up, hips stay high · each side · 45 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper Build · Snatch, Muscle &amp; Get-Up",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Single-Arm Dumbbell Snatch",
              "sets": 2,
              "reps": "5",
              "notes": "Reset · ~60% of your usual weight · From the floor to overhead in one fast pull · each arm · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · 30° bench · 90 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Elbows to the ribs · 90 sec rest"
            },
            {
              "name": "Arnold Press",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Rotate as you press · 90 sec rest"
            },
            {
              "name": "Renegade Rows",
              "sets": 1,
              "reps": "6",
              "notes": "Core · feet wide, hips square, no rocking · each arm · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Turkish Get-Up",
              "sets": 1,
              "reps": "1",
              "notes": "Core · slow, eyes on the bell · each side · 60 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 6,
          "title": "Active Recovery",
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
