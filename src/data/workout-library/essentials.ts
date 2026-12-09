import type { Program } from "./types";

export const essentials: Program = {
  "meta": {
    "id": "essentials",
    "title": "Code9 Essentials",
    "weeks": 9,
    "level": "beginner",
    "goals": [
      "general-fitness"
    ],
    "equipment": "minimal",
    "primaryCategory": "Life fit",
    "personaTags": [],
    "source": "Code9 Fitness",
    "copyright": "© Code9 Fitness (C9F)",
    "daysPerWeek": 3,
    "refined": false,
    "purchasable": true
  },
  "focus": "Moderate weights at 10–12 reps. Learn every lift.",
  "goalStatement": "Moderate weights at 10–12 reps. Learn every lift.",
  "overview": "Learn (weeks 1–3); Load (weeks 4–6); Get Strong (weeks 7–9); Peak &amp; Test (weeks 9); Reset Week (weeks 10)",
  "weeklyStructure": [
    {
      "day": 1,
      "focus": "Session A · Full Body"
    },
    {
      "day": 2,
      "focus": "Rest"
    },
    {
      "day": 3,
      "focus": "Rest"
    },
    {
      "day": 4,
      "focus": "Session B · Full Body"
    },
    {
      "day": 5,
      "focus": "Rest"
    },
    {
      "day": 6,
      "focus": "Session C · Full Body (optional)"
    },
    {
      "day": 7,
      "focus": "Rest"
    }
  ],
  "phases": [
    {
      "name": "Phase 1 — Learn",
      "weekStart": 1,
      "weekEnd": 3,
      "focus": "Moderate weights at 10–12 reps. Learn every lift.",
      "days": [
        {
          "day": 1,
          "title": "Session A · Full Body",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Goblet Squats",
              "sets": 3,
              "reps": "10–12",
              "notes": "Heavier every phase · 120 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "90 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlifts",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "30 s"
            }
          ]
        },
        {
          "day": 2,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Session B · Full Body",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Hip Thrusts",
              "sets": 3,
              "reps": "10–12",
              "notes": "Pause 1 s at the top · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8–10",
              "notes": "Each leg",
              "perSide": true
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Farmer Carry",
              "sets": 3,
              "reps": "40 m",
              "notes": "Heavy"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "8",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 6,
          "title": "Session C · Full Body (optional)",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "90 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "Each arm",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "12"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Side Plank",
              "sets": 2,
              "reps": "30–45 s",
              "perSide": true
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 6–9 · treadmill speed 3–5 km/h · straight after your session"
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
      "name": "Phase 2 — Load",
      "weekStart": 4,
      "weekEnd": 6,
      "focus": "Heavier at 8–10 reps.",
      "days": [
        {
          "day": 1,
          "title": "Session A · Full Body",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Goblet Squats",
              "sets": 3,
              "reps": "8–10",
              "notes": "Heavier every phase · 120 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlifts",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "40 s"
            }
          ]
        },
        {
          "day": 2,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Session B · Full Body",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Hip Thrusts",
              "sets": 3,
              "reps": "8–10",
              "notes": "Pause 1 s at the top · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8–10",
              "notes": "Each leg",
              "perSide": true
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Farmer Carry",
              "sets": 3,
              "reps": "40 m",
              "notes": "Heavy"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "8",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 6,
          "title": "Session C · Full Body (optional)",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "90 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "Each arm",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "12"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Side Plank",
              "sets": 2,
              "reps": "30–45 s",
              "perSide": true
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "25 min",
              "notes": "Incline 9–11 · treadmill speed 3–5 km/h · straight after your session"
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
      "name": "Phase 3 — Get Strong",
      "weekStart": 7,
      "weekEnd": 9,
      "focus": "Main lifts at 6–8 reps.",
      "days": [
        {
          "day": 1,
          "title": "Session A · Full Body",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Goblet Squats",
              "sets": 3,
              "reps": "6–8",
              "notes": "Heavier every phase · 120 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "6–8",
              "notes": "90 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlifts",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "45 s"
            }
          ]
        },
        {
          "day": 2,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Session B · Full Body",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Hip Thrusts",
              "sets": 3,
              "reps": "6–8",
              "notes": "Pause 1 s at the top · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8–10",
              "notes": "Each leg",
              "perSide": true
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Farmer Carry",
              "sets": 3,
              "reps": "40 m",
              "notes": "Heavy"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "8",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 6,
          "title": "Session C · Full Body (optional)",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "90 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "Each arm",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "12"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Side Plank",
              "sets": 2,
              "reps": "30–45 s",
              "perSide": true
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Incline 11–13 · treadmill speed 3–5 km/h · straight after your session"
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
          "title": "Session A · Full Body",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Benchmark · Max Push-Ups",
              "sets": 1,
              "reps": "Max",
              "notes": "One set, full range. Knee push-ups count — note which you did."
            },
            {
              "name": "Benchmark · Plank Hold",
              "sets": 1,
              "reps": "Max s",
              "notes": "Hold with perfect form — stop when the hips sag."
            },
            {
              "name": "Goblet Squats",
              "sets": 2,
              "reps": "6–8",
              "notes": "Heavier every phase · 120 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 2,
              "reps": "6–8",
              "notes": "90 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlifts",
              "sets": 2,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "45 s"
            }
          ]
        },
        {
          "day": 2,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Session B · Full Body",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Hip Thrusts",
              "sets": 2,
              "reps": "6–8",
              "notes": "Pause 1 s at the top · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 2,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8–10",
              "notes": "Each leg",
              "perSide": true
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "8–10",
              "notes": "90 sec rest"
            },
            {
              "name": "Farmer Carry",
              "sets": 2,
              "reps": "40 m",
              "notes": "Heavy"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "8",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 6,
          "title": "Session C · Full Body (optional)",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Benchmark · 2 km Time Trial",
              "sets": 1,
              "reps": "Time min",
              "notes": "Run, jog or brisk walk — log your time in minutes."
            },
            {
              "name": "Benchmark · 1-Minute Squats",
              "sets": 1,
              "reps": "Max",
              "notes": "As many full bodyweight squats as you can in 60 seconds."
            },
            {
              "name": "Leg Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "90 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 2,
              "reps": "10–12"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 2,
              "reps": "10",
              "notes": "Each arm",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "12"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Side Plank",
              "sets": 2,
              "reps": "30–45 s",
              "perSide": true
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 11–13 · treadmill speed 3–5 km/h · straight after your session"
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
          "title": "Session A · Full Body",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Goblet Squats",
              "sets": 2,
              "reps": "6–8",
              "notes": "Reset · ~60% of your usual weight · Heavier every phase · 120 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 2,
              "reps": "6–8",
              "notes": "Reset · ~60% of your usual weight · 90 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlifts",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · 90 sec rest"
            },
            {
              "name": "Plank",
              "sets": 1,
              "reps": "45 s"
            }
          ]
        },
        {
          "day": 2,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 3,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Session B · Full Body",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Hip Thrusts",
              "sets": 2,
              "reps": "6–8",
              "notes": "Reset · ~60% of your usual weight · Pause 1 s at the top · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · 90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 1,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · Each leg",
              "perSide": true
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · 90 sec rest"
            },
            {
              "name": "Farmer Carry",
              "sets": 2,
              "reps": "40 m",
              "notes": "Heavy"
            },
            {
              "name": "Dead Bug",
              "sets": 1,
              "reps": "8",
              "notes": "Reset · easy, smooth reps",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Rest",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 6,
          "title": "Session C · Full Body (optional)",
          "type": "strength",
          "exercises": [
            {
              "name": "Incline Walk Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Easy incline walk, then one light set of your first exercise"
            },
            {
              "name": "Leg Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · 90 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Each arm",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 1,
              "reps": "12",
              "notes": "Reset · ~60% of your usual weight"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 1,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight"
            },
            {
              "name": "Side Plank",
              "sets": 1,
              "reps": "30–45 s",
              "perSide": true
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "15 min",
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
