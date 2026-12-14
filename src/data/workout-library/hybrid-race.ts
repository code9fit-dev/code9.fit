import type { Program } from "./types";

export const hybridRace: Program = {
  "meta": {
    "id": "hybrid-race",
    "title": "Hybrid Race",
    "weeks": 9,
    "level": "intermediate",
    "goals": [
      "general-fitness"
    ],
    "equipment": "full-gym",
    "primaryCategory": "Hybrid",
    "personaTags": [],
    "source": "Code9 Fitness",
    "copyright": "© Code9 Fitness (C9F)",
    "daysPerWeek": 6,
    "refined": false,
    "purchasable": true
  },
  "focus": "Build race strength and learn every station: heavy lifts, sled work and a half race simulation.",
  "goalStatement": "Build race strength and learn every station: heavy lifts, sled work and a half race simulation.",
  "overview": "Strength &amp; Stations (weeks 1–3); Race Specific (weeks 4–6); Race Ready (weeks 7–9); Peak &amp; Test (weeks 9); Reset Week (weeks 10)",
  "weeklyStructure": [
    {
      "day": 1,
      "focus": "Lower Strength + Sled Stations"
    },
    {
      "day": 2,
      "focus": "Threshold Run + SkiErg"
    },
    {
      "day": 3,
      "focus": "Upper Strength + Carry &amp; Burpees"
    },
    {
      "day": 4,
      "focus": "Compromised Running"
    },
    {
      "day": 5,
      "focus": "Half Race Simulation"
    },
    {
      "day": 6,
      "focus": "Long Aerobic Run"
    },
    {
      "day": 7,
      "focus": "Rest"
    }
  ],
  "phases": [
    {
      "name": "Phase 1 — Strength &amp; Stations",
      "weekStart": 1,
      "weekEnd": 3,
      "focus": "Build race strength and learn every station: heavy lifts, sled work and a half race simulation.",
      "days": [
        {
          "day": 1,
          "title": "Lower Strength + Sled Stations",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "The Code9 Warm-Up flow: 3 min easy row or ski · torso swings · cossack squats · lunge to world’s greatest stretch · 2 light sets of the first lift"
            },
            {
              "name": "Back Squats",
              "sets": 4,
              "reps": "6",
              "notes": "Brace, depth, drive up · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "8",
              "notes": "Hips back, neutral back · 120 sec rest"
            },
            {
              "name": "Sled Push",
              "sets": 4,
              "reps": "25 m",
              "notes": "Race weight or heavier · low hips, arms locked · 60 sec rest"
            },
            {
              "name": "Sled Pull",
              "sets": 4,
              "reps": "25 m",
              "notes": "Hand over hand, walk it back · 60 sec rest"
            },
            {
              "name": "Sandbag Lunges",
              "sets": 3,
              "reps": "20 m",
              "notes": "Bag on the shoulders, knee kisses the floor · 60 sec rest"
            },
            {
              "name": "Wall Balls",
              "sets": 3,
              "reps": "20",
              "notes": "Finisher, unbroken if you can · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Threshold Run + SkiErg",
          "type": "cardio",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "Threshold Run",
              "sets": 4,
              "reps": "6 min",
              "notes": "Comfortably hard — about 1-hour race pace · 2 min easy between"
            },
            {
              "name": "SkiErg",
              "sets": 5,
              "reps": "250 m",
              "notes": "Hard and smooth · 60 sec rest"
            }
          ]
        },
        {
          "day": 3,
          "title": "Upper Strength + Carry &amp; Burpees",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "The Code9 Warm-Up flow: 3 min easy row or ski · torso swings · cossack squats · lunge to world’s greatest stretch · 2 light sets of the first lift"
            },
            {
              "name": "Push Press",
              "sets": 4,
              "reps": "6",
              "notes": "Dip and drive, lock out overhead · 150 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 4,
              "reps": "6–8",
              "notes": "Strict, full hang · 120 sec rest"
            },
            {
              "name": "Bench Press",
              "sets": 3,
              "reps": "8",
              "notes": "Controlled, 2 s down · 120 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "Heavy, no twisting · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Farmer Carry",
              "sets": 4,
              "reps": "50 m",
              "notes": "Race weight or heavier, fast steps · 60 sec rest"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 3,
              "reps": "10 m",
              "notes": "Chest to the floor, jump forward — steady rhythm · 60 sec rest"
            }
          ]
        },
        {
          "day": 4,
          "title": "Compromised Running",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "1 km Run",
              "sets": 4,
              "reps": "1000 m",
              "notes": "Race pace, straight into the station · repeat every round"
            },
            {
              "name": "Rowing",
              "sets": 1,
              "reps": "500 m",
              "notes": "Station 1 — strong, steady strokes"
            },
            {
              "name": "Wall Balls",
              "sets": 1,
              "reps": "30",
              "notes": "Station 2 — sets of 10–15, short breaks"
            },
            {
              "name": "Sandbag Lunges",
              "sets": 1,
              "reps": "25 m",
              "notes": "Station 3"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 1,
              "reps": "20 m",
              "notes": "Station 4 — then rest 2 min and start again from station 1"
            }
          ]
        },
        {
          "day": 5,
          "title": "Half Race Simulation",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "1 km Run",
              "sets": 4,
              "reps": "1000 m",
              "notes": "Before every station — 4 runs in total"
            },
            {
              "name": "SkiErg",
              "sets": 1,
              "reps": "500 m",
              "notes": "Station 1 · race weight"
            },
            {
              "name": "Sled Push",
              "sets": 1,
              "reps": "25 m",
              "notes": "Station 2 · race weight"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 1,
              "reps": "40 m",
              "notes": "Station 3 · race weight"
            },
            {
              "name": "Wall Balls",
              "sets": 1,
              "reps": "50",
              "notes": "Station 4 · race weight"
            }
          ]
        },
        {
          "day": 6,
          "title": "Long Aerobic Run",
          "type": "cardio",
          "exercises": [
            {
              "name": "Long Run",
              "sets": 1,
              "reps": "50 min",
              "notes": "Easy, conversational — practise race-day fuelling"
            },
            {
              "name": "Strides",
              "sets": 6,
              "reps": "20 s",
              "notes": "Fast but relaxed, walk back between"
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
      "name": "Phase 2 — Race Specific",
      "weekStart": 4,
      "weekEnd": 6,
      "focus": "More compromised running and longer stations. The simulation grows to six stations.",
      "days": [
        {
          "day": 1,
          "title": "Lower Strength + Sled Stations",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "The Code9 Warm-Up flow: 3 min easy row or ski · torso swings · cossack squats · lunge to world’s greatest stretch · 2 light sets of the first lift"
            },
            {
              "name": "Back Squats",
              "sets": 4,
              "reps": "5",
              "notes": "Brace, depth, drive up · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "8",
              "notes": "Hips back, neutral back · 120 sec rest"
            },
            {
              "name": "Sled Push",
              "sets": 5,
              "reps": "25 m",
              "notes": "Race weight or heavier · low hips, arms locked · 60 sec rest"
            },
            {
              "name": "Sled Pull",
              "sets": 5,
              "reps": "25 m",
              "notes": "Hand over hand, walk it back · 60 sec rest"
            },
            {
              "name": "Sandbag Lunges",
              "sets": 3,
              "reps": "25 m",
              "notes": "Bag on the shoulders, knee kisses the floor · 60 sec rest"
            },
            {
              "name": "Wall Balls",
              "sets": 3,
              "reps": "25",
              "notes": "Finisher, unbroken if you can · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Threshold Run + SkiErg",
          "type": "cardio",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "Threshold Run",
              "sets": 3,
              "reps": "10 min",
              "notes": "Comfortably hard — about 1-hour race pace · 2 min easy between"
            },
            {
              "name": "SkiErg",
              "sets": 6,
              "reps": "250 m",
              "notes": "Hard and smooth · 60 sec rest"
            }
          ]
        },
        {
          "day": 3,
          "title": "Upper Strength + Carry &amp; Burpees",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "The Code9 Warm-Up flow: 3 min easy row or ski · torso swings · cossack squats · lunge to world’s greatest stretch · 2 light sets of the first lift"
            },
            {
              "name": "Push Press",
              "sets": 4,
              "reps": "5",
              "notes": "Dip and drive, lock out overhead · 150 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 4,
              "reps": "6–10",
              "notes": "Strict, full hang · 120 sec rest"
            },
            {
              "name": "Bench Press",
              "sets": 3,
              "reps": "6",
              "notes": "Controlled, 2 s down · 120 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "Heavy, no twisting · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Farmer Carry",
              "sets": 4,
              "reps": "50 m",
              "notes": "Race weight or heavier, fast steps · 60 sec rest"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 4,
              "reps": "15 m",
              "notes": "Chest to the floor, jump forward — steady rhythm · 60 sec rest"
            }
          ]
        },
        {
          "day": 4,
          "title": "Compromised Running",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "1 km Run",
              "sets": 5,
              "reps": "1000 m",
              "notes": "Race pace, straight into the station · repeat every round"
            },
            {
              "name": "Rowing",
              "sets": 1,
              "reps": "750 m",
              "notes": "Station 1 — strong, steady strokes"
            },
            {
              "name": "Wall Balls",
              "sets": 1,
              "reps": "50",
              "notes": "Station 2 — sets of 10–15, short breaks"
            },
            {
              "name": "Sandbag Lunges",
              "sets": 1,
              "reps": "40 m",
              "notes": "Station 3"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 1,
              "reps": "30 m",
              "notes": "Station 4 — then rest 2 min and start again from station 1"
            }
          ]
        },
        {
          "day": 5,
          "title": "Race Simulation · 6 Stations",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "1 km Run",
              "sets": 6,
              "reps": "1000 m",
              "notes": "Before every station — 6 runs in total"
            },
            {
              "name": "SkiErg",
              "sets": 1,
              "reps": "750 m",
              "notes": "Station 1 · race weight"
            },
            {
              "name": "Sled Push",
              "sets": 1,
              "reps": "50 m",
              "notes": "Station 2 · race weight"
            },
            {
              "name": "Sled Pull",
              "sets": 1,
              "reps": "50 m",
              "notes": "Station 3 · race weight"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 1,
              "reps": "60 m",
              "notes": "Station 4 · race weight"
            },
            {
              "name": "Rowing",
              "sets": 1,
              "reps": "750 m",
              "notes": "Station 5 · race weight"
            },
            {
              "name": "Wall Balls",
              "sets": 1,
              "reps": "75",
              "notes": "Station 6 · race weight"
            }
          ]
        },
        {
          "day": 6,
          "title": "Long Aerobic Run",
          "type": "cardio",
          "exercises": [
            {
              "name": "Long Run",
              "sets": 1,
              "reps": "60 min",
              "notes": "Easy, conversational — practise race-day fuelling"
            },
            {
              "name": "Strides",
              "sets": 6,
              "reps": "20 s",
              "notes": "Fast but relaxed, walk back between"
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
      "name": "Phase 3 — Race Ready",
      "weekStart": 7,
      "weekEnd": 9,
      "focus": "Race distances and race weights: the full 8-station simulation for time.",
      "days": [
        {
          "day": 1,
          "title": "Lower Strength + Sled Stations",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "The Code9 Warm-Up flow: 3 min easy row or ski · torso swings · cossack squats · lunge to world’s greatest stretch · 2 light sets of the first lift"
            },
            {
              "name": "Back Squats",
              "sets": 4,
              "reps": "3–4",
              "notes": "Brace, depth, drive up · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "6",
              "notes": "Hips back, neutral back · 120 sec rest"
            },
            {
              "name": "Sled Push",
              "sets": 6,
              "reps": "25 m",
              "notes": "Race weight or heavier · low hips, arms locked · 60 sec rest"
            },
            {
              "name": "Sled Pull",
              "sets": 6,
              "reps": "25 m",
              "notes": "Hand over hand, walk it back · 60 sec rest"
            },
            {
              "name": "Sandbag Lunges",
              "sets": 3,
              "reps": "25 m",
              "notes": "Bag on the shoulders, knee kisses the floor · 60 sec rest"
            },
            {
              "name": "Wall Balls",
              "sets": 3,
              "reps": "30",
              "notes": "Finisher, unbroken if you can · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Threshold Run + SkiErg",
          "type": "cardio",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "Threshold Run",
              "sets": 2,
              "reps": "15 min",
              "notes": "Comfortably hard — about 1-hour race pace · 2 min easy between"
            },
            {
              "name": "SkiErg",
              "sets": 4,
              "reps": "500 m",
              "notes": "Hard and smooth · 60 sec rest"
            }
          ]
        },
        {
          "day": 3,
          "title": "Upper Strength + Carry &amp; Burpees",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "The Code9 Warm-Up flow: 3 min easy row or ski · torso swings · cossack squats · lunge to world’s greatest stretch · 2 light sets of the first lift"
            },
            {
              "name": "Push Press",
              "sets": 4,
              "reps": "4",
              "notes": "Dip and drive, lock out overhead · 150 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 4,
              "reps": "8–10",
              "notes": "Strict, full hang · 120 sec rest"
            },
            {
              "name": "Bench Press",
              "sets": 3,
              "reps": "5",
              "notes": "Controlled, 2 s down · 120 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "Heavy, no twisting · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Farmer Carry",
              "sets": 5,
              "reps": "100 m",
              "notes": "Race weight or heavier, fast steps · 60 sec rest"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 4,
              "reps": "20 m",
              "notes": "Chest to the floor, jump forward — steady rhythm · 60 sec rest"
            }
          ]
        },
        {
          "day": 4,
          "title": "Compromised Running",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "1 km Run",
              "sets": 6,
              "reps": "1000 m",
              "notes": "Race pace, straight into the station · repeat every round"
            },
            {
              "name": "Rowing",
              "sets": 1,
              "reps": "1000 m",
              "notes": "Station 1 — strong, steady strokes"
            },
            {
              "name": "Wall Balls",
              "sets": 1,
              "reps": "75",
              "notes": "Station 2 — sets of 10–15, short breaks"
            },
            {
              "name": "Sandbag Lunges",
              "sets": 1,
              "reps": "50 m",
              "notes": "Station 3"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 1,
              "reps": "40 m",
              "notes": "Station 4 — then rest 2 min and start again from station 1"
            }
          ]
        },
        {
          "day": 5,
          "title": "Full Race Simulation",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "1 km Run",
              "sets": 8,
              "reps": "1000 m",
              "notes": "Before every station — 8 runs in total"
            },
            {
              "name": "SkiErg",
              "sets": 1,
              "reps": "1000 m",
              "notes": "Station 1 · race weight"
            },
            {
              "name": "Sled Push",
              "sets": 1,
              "reps": "50 m",
              "notes": "Station 2 · race weight"
            },
            {
              "name": "Sled Pull",
              "sets": 1,
              "reps": "50 m",
              "notes": "Station 3 · race weight"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 1,
              "reps": "80 m",
              "notes": "Station 4 · race weight"
            },
            {
              "name": "Rowing",
              "sets": 1,
              "reps": "1000 m",
              "notes": "Station 5 · race weight"
            },
            {
              "name": "Farmer Carry",
              "sets": 1,
              "reps": "200 m",
              "notes": "Station 6 · race weight"
            },
            {
              "name": "Sandbag Lunges",
              "sets": 1,
              "reps": "100 m",
              "notes": "Station 7 · race weight"
            },
            {
              "name": "Wall Balls",
              "sets": 1,
              "reps": "100",
              "notes": "Station 8 · race weight"
            }
          ]
        },
        {
          "day": 6,
          "title": "Long Aerobic Run",
          "type": "cardio",
          "exercises": [
            {
              "name": "Long Run",
              "sets": 1,
              "reps": "70 min",
              "notes": "Easy, conversational — practise race-day fuelling"
            },
            {
              "name": "Strides",
              "sets": 6,
              "reps": "20 s",
              "notes": "Fast but relaxed, walk back between"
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
      "focus": "Taper: less volume, same intensity — then race (or run your full simulation) for time.",
      "days": [
        {
          "day": 1,
          "title": "Lower Strength + Sled Stations",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "The Code9 Warm-Up flow: 3 min easy row or ski · torso swings · cossack squats · lunge to world’s greatest stretch · 2 light sets of the first lift"
            },
            {
              "name": "Benchmark · Back Squat 3RM",
              "sets": 1,
              "reps": "3",
              "notes": "Build up over 4–5 sets to a heavy, clean triple. Log the weight."
            },
            {
              "name": "Back Squats",
              "sets": 2,
              "reps": "3–4",
              "notes": "Brace, depth, drive up · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 1,
              "reps": "6",
              "notes": "Hips back, neutral back · 120 sec rest"
            },
            {
              "name": "Sled Push",
              "sets": 4,
              "reps": "25 m",
              "notes": "Race weight or heavier · low hips, arms locked · 60 sec rest"
            },
            {
              "name": "Sled Pull",
              "sets": 4,
              "reps": "25 m",
              "notes": "Hand over hand, walk it back · 60 sec rest"
            },
            {
              "name": "Sandbag Lunges",
              "sets": 1,
              "reps": "25 m",
              "notes": "Bag on the shoulders, knee kisses the floor · 60 sec rest"
            },
            {
              "name": "Wall Balls",
              "sets": 1,
              "reps": "30",
              "notes": "Finisher, unbroken if you can · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Threshold Run + SkiErg",
          "type": "cardio",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "Benchmark · 5 km Time Trial",
              "sets": 1,
              "reps": "Time min",
              "notes": "Even pace, all out by the last kilometre. Log your time."
            }
          ]
        },
        {
          "day": 3,
          "title": "Upper Strength + Carry &amp; Burpees",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "The Code9 Warm-Up flow: 3 min easy row or ski · torso swings · cossack squats · lunge to world’s greatest stretch · 2 light sets of the first lift"
            },
            {
              "name": "Push Press",
              "sets": 2,
              "reps": "4",
              "notes": "Dip and drive, lock out overhead · 150 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 2,
              "reps": "8–10",
              "notes": "Strict, full hang · 120 sec rest"
            },
            {
              "name": "Bench Press",
              "sets": 1,
              "reps": "5",
              "notes": "Controlled, 2 s down · 120 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 1,
              "reps": "10",
              "notes": "Heavy, no twisting · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Farmer Carry",
              "sets": 3,
              "reps": "100 m",
              "notes": "Race weight or heavier, fast steps · 60 sec rest"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 2,
              "reps": "20 m",
              "notes": "Chest to the floor, jump forward — steady rhythm · 60 sec rest"
            }
          ]
        },
        {
          "day": 4,
          "title": "Easy Run + Strides",
          "type": "cardio",
          "exercises": [
            {
              "name": "Easy Run",
              "sets": 1,
              "reps": "25 min",
              "notes": "Conversational pace"
            },
            {
              "name": "Strides",
              "sets": 6,
              "reps": "20 s",
              "notes": "Fast but relaxed, walk back between"
            }
          ]
        },
        {
          "day": 5,
          "title": "Race Day · or Full Simulation",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "10 min",
              "notes": "Easy jog 5 min · leg swings · skips · 3 strides"
            },
            {
              "name": "Benchmark · Full Race Simulation",
              "sets": 1,
              "reps": "Time min",
              "notes": "8 × (1 km run + station) in race order at race weights — or your actual race. Log your total time."
            },
            {
              "name": "SkiErg",
              "sets": 1,
              "reps": "1000 m",
              "notes": "Station 1 · race weight"
            },
            {
              "name": "Sled Push",
              "sets": 1,
              "reps": "50 m",
              "notes": "Station 2 · race weight"
            },
            {
              "name": "Sled Pull",
              "sets": 1,
              "reps": "50 m",
              "notes": "Station 3 · race weight"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 1,
              "reps": "80 m",
              "notes": "Station 4 · race weight"
            },
            {
              "name": "Rowing",
              "sets": 1,
              "reps": "1000 m",
              "notes": "Station 5 · race weight"
            },
            {
              "name": "Farmer Carry",
              "sets": 1,
              "reps": "200 m",
              "notes": "Station 6 · race weight"
            },
            {
              "name": "Sandbag Lunges",
              "sets": 1,
              "reps": "100 m",
              "notes": "Station 7 · race weight"
            },
            {
              "name": "Wall Balls",
              "sets": 1,
              "reps": "100",
              "notes": "Station 8 · race weight"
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
    },
    {
      "name": "Phase + — Reset Week",
      "weekStart": 10,
      "weekEnd": 10,
      "focus": "Deload after the race: half the volume, easy aerobic work, recover fully.",
      "days": [
        {
          "day": 1,
          "title": "Lower Strength + Sled Stations",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "The Code9 Warm-Up flow: 3 min easy row or ski · torso swings · cossack squats · lunge to world’s greatest stretch · 2 light sets of the first lift"
            },
            {
              "name": "Back Squats",
              "sets": 2,
              "reps": "6",
              "notes": "Reset · ~60% of your usual weight · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · 120 sec rest"
            },
            {
              "name": "Sled Push",
              "sets": 2,
              "reps": "25 m",
              "notes": "Reset · ~60% of your usual weight · 60 sec rest"
            },
            {
              "name": "Sled Pull",
              "sets": 2,
              "reps": "25 m",
              "notes": "Reset · ~60% of your usual weight · 60 sec rest"
            },
            {
              "name": "Sandbag Lunges",
              "sets": 2,
              "reps": "20 m",
              "notes": "Reset · ~60% of your usual weight · 60 sec rest"
            },
            {
              "name": "Wall Balls",
              "sets": 2,
              "reps": "20",
              "notes": "Reset · ~60% of your usual weight · 60 sec rest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Active Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Upper Strength + Carry &amp; Burpees",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "The Code9 Warm-Up flow: 3 min easy row or ski · torso swings · cossack squats · lunge to world’s greatest stretch · 2 light sets of the first lift"
            },
            {
              "name": "Push Press",
              "sets": 2,
              "reps": "6",
              "notes": "Reset · ~60% of your usual weight · 150 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 2,
              "reps": "6–8",
              "notes": "Reset · ~60% of your usual weight · 120 sec rest"
            },
            {
              "name": "Bench Press",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · 120 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Farmer Carry",
              "sets": 2,
              "reps": "50 m",
              "notes": "Reset · ~60% of your usual weight · 60 sec rest"
            },
            {
              "name": "Burpee Broad Jumps",
              "sets": 2,
              "reps": "10 m",
              "notes": "Reset · ~60% of your usual weight · 60 sec rest"
            }
          ]
        },
        {
          "day": 4,
          "title": "Active Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 5,
          "title": "Easy Aerobic Session",
          "type": "cardio",
          "exercises": [
            {
              "name": "Easy Run or Ride",
              "sets": 1,
              "reps": "25–30 min",
              "notes": "Conversational pace"
            }
          ]
        },
        {
          "day": 6,
          "title": "Easy Long Run",
          "type": "cardio",
          "exercises": [
            {
              "name": "Long Run",
              "sets": 1,
              "reps": "35 min",
              "notes": "Easy pace"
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
    }
  ]
};
