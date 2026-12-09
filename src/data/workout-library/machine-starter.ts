import type { Program } from "./types";

export const machineStarter: Program = {
  "meta": {
    "id": "machine-starter",
    "title": "Machine Starter",
    "weeks": 4,
    "level": "beginner",
    "goals": [
      "general-fitness"
    ],
    "equipment": "full-gym",
    "primaryCategory": "Start here",
    "personaTags": [],
    "source": "Code9 Fitness",
    "copyright": "© Code9 Fitness (C9F)",
    "daysPerWeek": 3,
    "refined": false,
    "purchasable": true
  },
  "focus": "Light weights you could lift 18–20 times. Find your seat and pad settings and learn the 2 · 1 · 3 tempo.",
  "goalStatement": "Light weights you could lift 18–20 times. Find your seat and pad settings and learn the 2 · 1 · 3 tempo.",
  "overview": "Learn the machines (weeks 1); Add weight (weeks 2); Add a set (weeks 3); Heavier presses (weeks 4)",
  "weeklyStructure": [
    {
      "day": 1,
      "focus": "Session A · Legs, Glutes & Chest"
    },
    {
      "day": 2,
      "focus": "Rest or Easy Walk"
    },
    {
      "day": 3,
      "focus": "Session B · Legs, Glutes & Shoulders"
    },
    {
      "day": 4,
      "focus": "Rest or Easy Walk"
    },
    {
      "day": 5,
      "focus": "Legs Day · Machines + First Dumbbells"
    },
    {
      "day": 6,
      "focus": "Rest or Easy Walk"
    },
    {
      "day": 7,
      "focus": "Rest"
    }
  ],
  "phases": [
    {
      "name": "Phase 1 — Learn the machines",
      "weekStart": 1,
      "weekEnd": 1,
      "focus": "Light weights you could lift 18–20 times. Find your seat and pad settings and learn the 2 · 1 · 3 tempo.",
      "days": [
        {
          "day": 1,
          "title": "Session A · Legs, Glutes & Chest",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 3,
              "reps": "12",
              "notes": "Feet hip-width, mid-plate"
            },
            {
              "name": "Prone Leg Curl",
              "sets": 3,
              "reps": "12",
              "notes": "Lying hamstring curl"
            },
            {
              "name": "Leg Extension",
              "sets": 2,
              "reps": "15"
            },
            {
              "name": "Chest Press",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Abductor",
              "sets": 2,
              "reps": "15",
              "notes": "Legs out"
            },
            {
              "name": "Low Row or Lat Pulldown",
              "sets": 3,
              "reps": "12",
              "notes": "Optional, recommended — balances the pressing"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "6",
              "notes": "Slow — lower back stays on the floor",
              "perSide": true
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Rest or Easy Walk",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Session B · Legs, Glutes & Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 3,
              "reps": "12",
              "notes": "Feet slightly higher on the plate"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Shoulder Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "Adductor",
              "sets": 2,
              "reps": "15",
              "notes": "Legs in"
            },
            {
              "name": "Leg Extension",
              "sets": 2,
              "reps": "15",
              "notes": "Lighter than Session A — a pump finisher"
            },
            {
              "name": "Low Row or Lat Pulldown",
              "sets": 3,
              "reps": "12",
              "notes": "Optional, recommended — balances the pressing"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "20–30 s",
              "notes": "Elbows under shoulders, squeeze the glutes"
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 4,
          "title": "Rest or Easy Walk",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 5,
          "title": "Legs Day · Machines + First Dumbbells",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Dumbbell Goblet Squat",
              "sets": 3,
              "reps": "10",
              "notes": "Your first free-weight lift"
            },
            {
              "name": "Leg Extension",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 3,
              "reps": "10",
              "notes": "Start light — learn the hinge"
            },
            {
              "name": "Abductor",
              "sets": 2,
              "reps": "15"
            },
            {
              "name": "Adductor",
              "sets": 2,
              "reps": "15"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "6",
              "notes": "Slow — lower back stays on the floor",
              "perSide": true
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 6,
          "title": "Rest or Easy Walk",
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
      "name": "Phase 2 — Add weight",
      "weekStart": 2,
      "weekEnd": 2,
      "focus": "Same sets and reps — add one plate wherever 12 reps felt easy.",
      "days": [
        {
          "day": 1,
          "title": "Session A · Legs, Glutes & Chest",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 3,
              "reps": "12",
              "notes": "Feet hip-width, mid-plate"
            },
            {
              "name": "Prone Leg Curl",
              "sets": 3,
              "reps": "12",
              "notes": "Lying hamstring curl"
            },
            {
              "name": "Leg Extension",
              "sets": 2,
              "reps": "15"
            },
            {
              "name": "Chest Press",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Abductor",
              "sets": 2,
              "reps": "15",
              "notes": "Legs out"
            },
            {
              "name": "Low Row or Lat Pulldown",
              "sets": 3,
              "reps": "12",
              "notes": "Optional, recommended — balances the pressing"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "6",
              "notes": "Slow — lower back stays on the floor",
              "perSide": true
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Rest or Easy Walk",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Session B · Legs, Glutes & Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 3,
              "reps": "12",
              "notes": "Feet slightly higher on the plate"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Shoulder Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "Adductor",
              "sets": 2,
              "reps": "15",
              "notes": "Legs in"
            },
            {
              "name": "Leg Extension",
              "sets": 2,
              "reps": "15",
              "notes": "Lighter than Session A — a pump finisher"
            },
            {
              "name": "Low Row or Lat Pulldown",
              "sets": 3,
              "reps": "12",
              "notes": "Optional, recommended — balances the pressing"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "20–30 s",
              "notes": "Elbows under shoulders, squeeze the glutes"
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 4,
          "title": "Rest or Easy Walk",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 5,
          "title": "Upper Body Day · Machines + Dumbbells",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Chest Press",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Lat Pulldown or Low Row",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Shoulder Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "One-Arm Dumbbell Row",
              "sets": 3,
              "reps": "10",
              "notes": "Each arm"
            },
            {
              "name": "Dumbbell Lateral Raise",
              "sets": 2,
              "reps": "12–15",
              "notes": "Light — 2–4 kg is normal"
            },
            {
              "name": "Dumbbell Biceps Curl",
              "sets": 2,
              "reps": "12"
            },
            {
              "name": "Dumbbell Overhead Triceps Extension",
              "sets": 2,
              "reps": "12"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "20–30 s",
              "notes": "Elbows under shoulders, squeeze the glutes"
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 6,
          "title": "Rest or Easy Walk",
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
      "name": "Phase 3 — Add a set",
      "weekStart": 3,
      "weekEnd": 3,
      "focus": "Four days: Legs, Upper, A, B. A 4th set on the leg press and both leg curls.",
      "days": [
        {
          "day": 1,
          "title": "Legs Day · Machines + First Dumbbells",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 4,
              "reps": "12"
            },
            {
              "name": "Dumbbell Goblet Squat",
              "sets": 3,
              "reps": "10",
              "notes": "Your first free-weight lift"
            },
            {
              "name": "Leg Extension",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 4,
              "reps": "12"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 3,
              "reps": "10",
              "notes": "Start light — learn the hinge"
            },
            {
              "name": "Abductor",
              "sets": 2,
              "reps": "15"
            },
            {
              "name": "Adductor",
              "sets": 2,
              "reps": "15"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "6",
              "notes": "Slow — lower back stays on the floor",
              "perSide": true
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper Body Day · Machines + Dumbbells",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Chest Press",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Lat Pulldown or Low Row",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Shoulder Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "One-Arm Dumbbell Row",
              "sets": 3,
              "reps": "10",
              "notes": "Each arm"
            },
            {
              "name": "Dumbbell Lateral Raise",
              "sets": 2,
              "reps": "12–15",
              "notes": "Light — 2–4 kg is normal"
            },
            {
              "name": "Dumbbell Biceps Curl",
              "sets": 2,
              "reps": "12"
            },
            {
              "name": "Dumbbell Overhead Triceps Extension",
              "sets": 2,
              "reps": "12"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "20–30 s",
              "notes": "Elbows under shoulders, squeeze the glutes"
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 3,
          "title": "Rest or Easy Walk",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Session A · Legs, Glutes & Chest",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 4,
              "reps": "12",
              "notes": "Feet hip-width, mid-plate"
            },
            {
              "name": "Prone Leg Curl",
              "sets": 4,
              "reps": "12",
              "notes": "Lying hamstring curl"
            },
            {
              "name": "Leg Extension",
              "sets": 2,
              "reps": "15"
            },
            {
              "name": "Chest Press",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Abductor",
              "sets": 2,
              "reps": "15",
              "notes": "Legs out"
            },
            {
              "name": "Low Row or Lat Pulldown",
              "sets": 3,
              "reps": "12",
              "notes": "Optional, recommended — balances the pressing"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "6",
              "notes": "Slow — lower back stays on the floor",
              "perSide": true
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Session B · Legs, Glutes & Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 4,
              "reps": "12",
              "notes": "Feet slightly higher on the plate"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 4,
              "reps": "12"
            },
            {
              "name": "Shoulder Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "Adductor",
              "sets": 2,
              "reps": "15",
              "notes": "Legs in"
            },
            {
              "name": "Leg Extension",
              "sets": 2,
              "reps": "15",
              "notes": "Lighter than Session A — a pump finisher"
            },
            {
              "name": "Low Row or Lat Pulldown",
              "sets": 3,
              "reps": "12",
              "notes": "Optional, recommended — balances the pressing"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "20–30 s",
              "notes": "Elbows under shoulders, squeeze the glutes"
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 6,
          "title": "Rest or Easy Walk",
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
      "name": "Phase 4 — Heavier presses",
      "weekStart": 4,
      "weekEnd": 4,
      "focus": "Chest and shoulder press move to 3 × 10 with a slightly heavier weight. Finish by comparing week 1 and week 4.",
      "days": [
        {
          "day": 1,
          "title": "Legs Day · Machines + First Dumbbells",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 4,
              "reps": "12"
            },
            {
              "name": "Dumbbell Goblet Squat",
              "sets": 3,
              "reps": "10",
              "notes": "Your first free-weight lift"
            },
            {
              "name": "Leg Extension",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 4,
              "reps": "12"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 3,
              "reps": "10",
              "notes": "Start light — learn the hinge"
            },
            {
              "name": "Abductor",
              "sets": 2,
              "reps": "15"
            },
            {
              "name": "Adductor",
              "sets": 2,
              "reps": "15"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "6",
              "notes": "Slow — lower back stays on the floor",
              "perSide": true
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper Body Day · Machines + Dumbbells",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Chest Press",
              "sets": 3,
              "reps": "10",
              "notes": "Slightly heavier than week 3"
            },
            {
              "name": "Lat Pulldown or Low Row",
              "sets": 3,
              "reps": "12"
            },
            {
              "name": "Shoulder Press",
              "sets": 3,
              "reps": "10",
              "notes": "Slightly heavier than week 3"
            },
            {
              "name": "One-Arm Dumbbell Row",
              "sets": 3,
              "reps": "10",
              "notes": "Each arm"
            },
            {
              "name": "Dumbbell Lateral Raise",
              "sets": 2,
              "reps": "12–15",
              "notes": "Light — 2–4 kg is normal"
            },
            {
              "name": "Dumbbell Biceps Curl",
              "sets": 2,
              "reps": "12"
            },
            {
              "name": "Dumbbell Overhead Triceps Extension",
              "sets": 2,
              "reps": "12"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "20–30 s",
              "notes": "Elbows under shoulders, squeeze the glutes"
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 3,
          "title": "Rest or Easy Walk",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Session A · Legs, Glutes & Chest",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 4,
              "reps": "12",
              "notes": "Feet hip-width, mid-plate"
            },
            {
              "name": "Prone Leg Curl",
              "sets": 4,
              "reps": "12",
              "notes": "Lying hamstring curl"
            },
            {
              "name": "Leg Extension",
              "sets": 2,
              "reps": "15"
            },
            {
              "name": "Chest Press",
              "sets": 3,
              "reps": "10",
              "notes": "Slightly heavier than week 3"
            },
            {
              "name": "Abductor",
              "sets": 2,
              "reps": "15",
              "notes": "Legs out"
            },
            {
              "name": "Low Row or Lat Pulldown",
              "sets": 3,
              "reps": "12",
              "notes": "Optional, recommended — balances the pressing"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "6",
              "notes": "Slow — lower back stays on the floor",
              "perSide": true
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Session B · Legs, Glutes & Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Machine Warm-Up",
              "sets": 1,
              "reps": "8–10 min",
              "notes": "Easy bike + squats, bridges, arm circles"
            },
            {
              "name": "Linear Leg Press",
              "sets": 4,
              "reps": "12",
              "notes": "Feet slightly higher on the plate"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 4,
              "reps": "12"
            },
            {
              "name": "Shoulder Press",
              "sets": 3,
              "reps": "10",
              "notes": "Slightly heavier than week 3"
            },
            {
              "name": "Adductor",
              "sets": 2,
              "reps": "15",
              "notes": "Legs in"
            },
            {
              "name": "Leg Extension",
              "sets": 2,
              "reps": "15",
              "notes": "Lighter than Session A — a pump finisher"
            },
            {
              "name": "Low Row or Lat Pulldown",
              "sets": 3,
              "reps": "12",
              "notes": "Optional, recommended — balances the pressing"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "20–30 s",
              "notes": "Elbows under shoulders, squeeze the glutes"
            },
            {
              "name": "Cool-Down Stretch",
              "sets": 1,
              "reps": "5 min",
              "notes": "Quads, hamstrings, hip flexors, chest"
            }
          ]
        },
        {
          "day": 6,
          "title": "Rest or Easy Walk",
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
