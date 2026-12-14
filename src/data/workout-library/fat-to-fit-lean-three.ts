import type { Program } from "./types";

export const fatToFitLeanThree: Program = {
  "meta": {
    "id": "fat-to-fit-lean-three",
    "title": "Fat-to-Fit Lean Three",
    "weeks": 9,
    "level": "intermediate",
    "goals": [
      "fat-loss"
    ],
    "equipment": "full-gym",
    "primaryCategory": "Fat-to-Fit",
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
      "focus": "Strength A · Squat &amp; Push"
    },
    {
      "day": 2,
      "focus": "Recovery"
    },
    {
      "day": 3,
      "focus": "Strength B · Hinge, Pull &amp; Finisher"
    },
    {
      "day": 4,
      "focus": "Recovery"
    },
    {
      "day": 5,
      "focus": "Full-Body Circuit"
    },
    {
      "day": 6,
      "focus": "Optional · Long Incline Walk"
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
          "title": "Strength A · Squat &amp; Push",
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
              "reps": "8",
              "notes": "Brace, depth, drive up · 150 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Single-Arm Dumbbell Rows · no rest, straight to A2 · 2 s down"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · Elbow to the hip · each arm · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Walking Lunges",
              "sets": 3,
              "reps": "10",
              "notes": "B1 · superset with Plank · no rest, straight to B2 · Long steps · each leg",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 3,
              "reps": "40 s",
              "notes": "B2 · Core · squeeze glutes · 60 sec rest after B2"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 2,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Strength B · Hinge, Pull &amp; Finisher",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 4,
              "reps": "8",
              "notes": "Hips back, neutral back · 150 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 3,
              "reps": "6–8",
              "notes": "Band or assisted machine if needed · 90 sec rest"
            },
            {
              "name": "Push Press",
              "sets": 3,
              "reps": "8",
              "notes": "Dip and drive · 90 sec rest"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "10",
              "notes": "Pause at lockout · 60 sec rest"
            },
            {
              "name": "Kettlebell Swings",
              "sets": 4,
              "reps": "30 s",
              "notes": "Finisher · snap the hips, 30 s on / 30 s off · 30 sec rest"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 4,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 5,
          "title": "Full-Body Circuit",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Goblet Squat",
              "sets": 3,
              "reps": "12",
              "notes": "Circuit · move straight to the next exercise"
            },
            {
              "name": "Renegade Rows",
              "sets": 3,
              "reps": "8",
              "notes": "Hips square · each arm",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 3,
              "reps": "10",
              "notes": "Knee-height box · each leg",
              "perSide": true
            },
            {
              "name": "Dumbbell Thrusters",
              "sets": 3,
              "reps": "10",
              "notes": "Squat and press in one move"
            },
            {
              "name": "Mountain Climbers",
              "sets": 3,
              "reps": "30 s",
              "notes": "Rest 90 s after this, then start the next round"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 6,
          "title": "Optional · Long Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Optional 4th day · incline 9 to max · speed 3–5 km/h · podcast pace"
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
          "title": "Strength A · Squat &amp; Push",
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
              "reps": "6–8",
              "notes": "Brace, depth, drive up · 150 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "A1 · superset with Single-Arm Dumbbell Rows · no rest, straight to A2 · 2 s down"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · Elbow to the hip · each arm · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Walking Lunges",
              "sets": 3,
              "reps": "10",
              "notes": "B1 · superset with Plank · no rest, straight to B2 · Long steps · each leg",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 3,
              "reps": "45 s",
              "notes": "B2 · Core · squeeze glutes · 60 sec rest after B2"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "25 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 2,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Strength B · Hinge, Pull &amp; Finisher",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 4,
              "reps": "8",
              "notes": "Hips back, neutral back · 150 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 3,
              "reps": "8",
              "notes": "Band or assisted machine if needed · 90 sec rest"
            },
            {
              "name": "Push Press",
              "sets": 3,
              "reps": "6–8",
              "notes": "Dip and drive · 90 sec rest"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "10",
              "notes": "Pause at lockout · 60 sec rest"
            },
            {
              "name": "Kettlebell Swings",
              "sets": 5,
              "reps": "30 s",
              "notes": "Finisher · snap the hips, 30 s on / 30 s off · 30 sec rest"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "25 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 4,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 5,
          "title": "Full-Body Circuit",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Goblet Squat",
              "sets": 4,
              "reps": "12",
              "notes": "Circuit · move straight to the next exercise"
            },
            {
              "name": "Renegade Rows",
              "sets": 4,
              "reps": "8",
              "notes": "Hips square · each arm",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 4,
              "reps": "10",
              "notes": "Knee-height box · each leg",
              "perSide": true
            },
            {
              "name": "Dumbbell Thrusters",
              "sets": 4,
              "reps": "12",
              "notes": "Squat and press in one move"
            },
            {
              "name": "Mountain Climbers",
              "sets": 4,
              "reps": "40 s",
              "notes": "Rest 90 s after this, then start the next round"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "25 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 6,
          "title": "Optional · Long Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "35 min",
              "notes": "Optional 4th day · incline 9 to max · speed 3–5 km/h · podcast pace"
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
          "title": "Strength A · Squat &amp; Push",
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
              "reps": "5–6",
              "notes": "Brace, depth, drive up · 150 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "8",
              "notes": "A1 · superset with Single-Arm Dumbbell Rows · no rest, straight to A2 · 2 s down"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "8–10",
              "notes": "A2 · Elbow to the hip · each arm · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Walking Lunges",
              "sets": 3,
              "reps": "12",
              "notes": "B1 · superset with Plank · no rest, straight to B2 · Long steps · each leg",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 3,
              "reps": "60 s",
              "notes": "B2 · Core · squeeze glutes · 60 sec rest after B2"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 2,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Strength B · Hinge, Pull &amp; Finisher",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 4,
              "reps": "6",
              "notes": "Hips back, neutral back · 150 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 3,
              "reps": "8–10",
              "notes": "Band or assisted machine if needed · 90 sec rest"
            },
            {
              "name": "Push Press",
              "sets": 3,
              "reps": "6",
              "notes": "Dip and drive · 90 sec rest"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "8",
              "notes": "Pause at lockout · 60 sec rest"
            },
            {
              "name": "Kettlebell Swings",
              "sets": 6,
              "reps": "30 s",
              "notes": "Finisher · snap the hips, 30 s on / 30 s off · 30 sec rest"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 4,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 5,
          "title": "Full-Body Circuit",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Goblet Squat",
              "sets": 4,
              "reps": "15",
              "notes": "Circuit · move straight to the next exercise"
            },
            {
              "name": "Renegade Rows",
              "sets": 4,
              "reps": "10",
              "notes": "Hips square · each arm",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 4,
              "reps": "12",
              "notes": "Knee-height box · each leg",
              "perSide": true
            },
            {
              "name": "Dumbbell Thrusters",
              "sets": 4,
              "reps": "12",
              "notes": "Squat and press in one move"
            },
            {
              "name": "Mountain Climbers",
              "sets": 4,
              "reps": "40 s",
              "notes": "Rest 90 s after this, then start the next round"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 6,
          "title": "Optional · Long Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "40 min",
              "notes": "Optional 4th day · incline 9 to max · speed 3–5 km/h · podcast pace"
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
          "title": "Strength A · Squat &amp; Push",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Benchmark · Push-Up Max",
              "sets": 1,
              "reps": "Max",
              "notes": "Chest to fist height, body in one line. Log the reps."
            },
            {
              "name": "Back Squat",
              "sets": 3,
              "reps": "5–6",
              "notes": "Brace, depth, drive up · 150 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 2,
              "reps": "8",
              "notes": "2 s down · 90 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "8–10",
              "notes": "Elbow to the hip · each arm · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Walking Lunges",
              "sets": 3,
              "reps": "12",
              "notes": "Long steps · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "60 s",
              "notes": "Core · squeeze glutes · 45 sec rest"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 2,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Strength B · Hinge, Pull &amp; Finisher",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Benchmark · Romanian Deadlift 8RM",
              "sets": 1,
              "reps": "8",
              "notes": "Heaviest clean set of 8, neutral back. Log the weight."
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "6",
              "notes": "Hips back, neutral back · 150 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 2,
              "reps": "8–10",
              "notes": "Band or assisted machine if needed · 90 sec rest"
            },
            {
              "name": "Push Press",
              "sets": 3,
              "reps": "6",
              "notes": "Dip and drive · 90 sec rest"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "8",
              "notes": "Pause at lockout · 60 sec rest"
            },
            {
              "name": "Kettlebell Swings",
              "sets": 6,
              "reps": "30 s",
              "notes": "Finisher · snap the hips, 30 s on / 30 s off · 30 sec rest"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 4,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 5,
          "title": "Full-Body Circuit",
          "type": "hiit",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Benchmark · Plank Hold",
              "sets": 1,
              "reps": "Max s",
              "notes": "Perfect form — stop when the hips sag. Log the time."
            },
            {
              "name": "Goblet Squat",
              "sets": 3,
              "reps": "15",
              "notes": "Circuit · move straight to the next exercise"
            },
            {
              "name": "Renegade Rows",
              "sets": 3,
              "reps": "10",
              "notes": "Hips square · each arm",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 4,
              "reps": "12",
              "notes": "Knee-height box · each leg",
              "perSide": true
            },
            {
              "name": "Dumbbell Thrusters",
              "sets": 4,
              "reps": "12",
              "notes": "Squat and press in one move"
            },
            {
              "name": "Mountain Climbers",
              "sets": 4,
              "reps": "40 s",
              "notes": "Rest 90 s after this, then start the next round"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 6,
          "title": "Optional · Long Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "40 min",
              "notes": "Optional 4th day · incline 9 to max · speed 3–5 km/h · podcast pace"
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
          "title": "Strength A · Squat &amp; Push",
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
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Brace, depth, drive up · 150 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · 2 s down · 90 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Elbow to the hip · each arm · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Walking Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Long steps · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 1,
              "reps": "40 s",
              "notes": "Core · squeeze glutes · 45 sec rest"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 2,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Strength B · Hinge, Pull &amp; Finisher",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Hips back, neutral back · 150 sec rest"
            },
            {
              "name": "Pull-Ups",
              "sets": 2,
              "reps": "6–8",
              "notes": "Reset · ~60% of your usual weight · Band or assisted machine if needed · 90 sec rest"
            },
            {
              "name": "Push Press",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Dip and drive · 90 sec rest"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Pause at lockout · 60 sec rest"
            },
            {
              "name": "Kettlebell Swings",
              "sets": 2,
              "reps": "30 s",
              "notes": "Reset · ~60% of your usual weight · Finisher · snap the hips, 30 s on / 30 s off · 30 sec rest"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails"
            }
          ]
        },
        {
          "day": 4,
          "title": "Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 5,
          "title": "Active Recovery",
          "type": "rest",
          "exercises": []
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
