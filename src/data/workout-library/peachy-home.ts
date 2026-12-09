import type { Program } from "./types";

export const peachyHome: Program = {
  "meta": {
    "id": "peachy-home",
    "title": "Peachy Home",
    "weeks": 9,
    "level": "beginner",
    "goals": [
      "muscle-gain"
    ],
    "equipment": "minimal",
    "primaryCategory": "Peachy",
    "personaTags": [],
    "source": "Code9 Fitness",
    "copyright": "© Code9 Fitness (C9F)",
    "daysPerWeek": 6,
    "refined": false,
    "purchasable": true
  },
  "focus": "Learn the hip thrust and squat groove; 10–12 reps with a 2-second squeeze.",
  "goalStatement": "Learn the hip thrust and squat groove; 10–12 reps with a 2-second squeeze.",
  "overview": "Foundation (weeks 1–3); Overload (weeks 4–6); Sculpt (weeks 7–9); Peak &amp; Test (weeks 9); Reset Week (weeks 10)",
  "weeklyStructure": [
    {
      "day": 1,
      "focus": "Lower A · Glute Max"
    },
    {
      "day": 2,
      "focus": "Upper A · Back &amp; Shoulders"
    },
    {
      "day": 3,
      "focus": "Incline Walk"
    },
    {
      "day": 4,
      "focus": "Lower B · Squat &amp; Shape"
    },
    {
      "day": 5,
      "focus": "Upper B · Press, Pull &amp; Arms"
    },
    {
      "day": 6,
      "focus": "Incline Walk"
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
      "focus": "Learn the hip thrust and squat groove; 10–12 reps with a 2-second squeeze.",
      "days": [
        {
          "day": 1,
          "title": "Lower A · Glute Max",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Hip Thrusts",
              "sets": 4,
              "reps": "12–15",
              "notes": "Shoulders on the sofa or bench, dumbbell on the hips · pause 2 s · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlifts",
              "sets": 3,
              "reps": "10–12",
              "notes": "90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "10",
              "notes": "Back foot on the chair · each leg",
              "perSide": true
            },
            {
              "name": "Seated Band Abductions",
              "sets": 3,
              "reps": "20"
            },
            {
              "name": "Frog Pumps",
              "sets": 2,
              "reps": "20–30"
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
          "day": 2,
          "title": "Upper A · Back &amp; Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Push-Ups",
              "sets": 3,
              "reps": "6–12",
              "notes": "Knees down when form slips"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 4,
              "reps": "10–12",
              "notes": "Each arm",
              "perSide": true
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Resistance Band Face Pulls",
              "sets": 3,
              "reps": "15"
            }
          ]
        },
        {
          "day": 3,
          "title": "Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Treadmill: incline 6–9 · speed 3–5 km/h. No treadmill? Brisk walk up hills or stairs."
            }
          ]
        },
        {
          "day": 4,
          "title": "Lower B · Squat &amp; Shape",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Sumo Squats",
              "sets": 4,
              "reps": "12–15",
              "notes": "Heavy dumbbell between the legs · 90 sec rest"
            },
            {
              "name": "B-Stance Hip Thrusts",
              "sets": 3,
              "reps": "10–12",
              "notes": "Each side · dumbbell on the hip",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 3,
              "reps": "10",
              "notes": "Chair height · each leg",
              "perSide": true
            },
            {
              "name": "Curtsy Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Each leg",
              "perSide": true
            },
            {
              "name": "Side Plank Hip Lifts",
              "sets": 2,
              "reps": "10",
              "notes": "Each side",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "30 s"
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper B · Press, Pull &amp; Arms",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "On a bench or the floor"
            },
            {
              "name": "Resistance Band Rows",
              "sets": 4,
              "reps": "12–15",
              "notes": "Pause 1 s at the back"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Resistance Band Pull-Aparts",
              "sets": 2,
              "reps": "15–20"
            },
            {
              "name": "Band Bicep Curls",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Tricep Extensions",
              "sets": 2,
              "reps": "12–15"
            }
          ]
        },
        {
          "day": 6,
          "title": "Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Treadmill: incline 6–9 · speed 3–5 km/h. No treadmill? Brisk walk up hills or stairs."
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
      "name": "Phase 2 — Overload",
      "weekStart": 4,
      "weekEnd": 6,
      "focus": "Heavier main lifts at 8–10, pull-ups instead of the pulldown.",
      "days": [
        {
          "day": 1,
          "title": "Lower A · Glute Max",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Hip Thrusts",
              "sets": 4,
              "reps": "10–12",
              "notes": "Shoulders on the sofa or bench, dumbbell on the hips · pause 2 s · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlifts",
              "sets": 3,
              "reps": "10–12",
              "notes": "90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "10",
              "notes": "Back foot on the chair · each leg",
              "perSide": true
            },
            {
              "name": "Seated Band Abductions",
              "sets": 3,
              "reps": "20"
            },
            {
              "name": "Frog Pumps",
              "sets": 2,
              "reps": "20–30"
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
          "day": 2,
          "title": "Upper A · Back &amp; Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Push-Ups",
              "sets": 3,
              "reps": "8–15",
              "notes": "Knees down when form slips"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 4,
              "reps": "10–12",
              "notes": "Each arm",
              "perSide": true
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Resistance Band Face Pulls",
              "sets": 3,
              "reps": "15"
            }
          ]
        },
        {
          "day": 3,
          "title": "Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Walk",
              "sets": 1,
              "reps": "25 min",
              "notes": "Treadmill: incline 9–11 · speed 3–5 km/h. No treadmill? Brisk walk up hills or stairs."
            }
          ]
        },
        {
          "day": 4,
          "title": "Lower B · Squat &amp; Shape",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Sumo Squats",
              "sets": 4,
              "reps": "10–12",
              "notes": "Heavy dumbbell between the legs · 90 sec rest"
            },
            {
              "name": "B-Stance Hip Thrusts",
              "sets": 3,
              "reps": "10–12",
              "notes": "Each side · dumbbell on the hip",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 3,
              "reps": "10",
              "notes": "Chair height · each leg",
              "perSide": true
            },
            {
              "name": "Curtsy Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Each leg",
              "perSide": true
            },
            {
              "name": "Side Plank Hip Lifts",
              "sets": 2,
              "reps": "10",
              "notes": "Each side",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "40 s"
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper B · Press, Pull &amp; Arms",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "On a bench or the floor"
            },
            {
              "name": "Resistance Band Rows",
              "sets": 4,
              "reps": "12–15",
              "notes": "Pause 1 s at the back"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Resistance Band Pull-Aparts",
              "sets": 2,
              "reps": "15–20"
            },
            {
              "name": "Band Bicep Curls",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Tricep Extensions",
              "sets": 2,
              "reps": "12–15"
            }
          ]
        },
        {
          "day": 6,
          "title": "Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Walk",
              "sets": 1,
              "reps": "25 min",
              "notes": "Treadmill: incline 9–11 · speed 3–5 km/h. No treadmill? Brisk walk up hills or stairs."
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
      "name": "Phase 3 — Sculpt",
      "weekStart": 7,
      "weekEnd": 9,
      "focus": "Heaviest phase: 6–8 on hip thrusts and squats, pump work stays light and strict.",
      "days": [
        {
          "day": 1,
          "title": "Lower A · Glute Max",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Hip Thrusts",
              "sets": 4,
              "reps": "8–10",
              "notes": "Shoulders on the sofa or bench, dumbbell on the hips · pause 2 s · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlifts",
              "sets": 3,
              "reps": "10–12",
              "notes": "90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 3,
              "reps": "10",
              "notes": "Back foot on the chair · each leg",
              "perSide": true
            },
            {
              "name": "Seated Band Abductions",
              "sets": 3,
              "reps": "20"
            },
            {
              "name": "Frog Pumps",
              "sets": 2,
              "reps": "20–30"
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
          "day": 2,
          "title": "Upper A · Back &amp; Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Push-Ups",
              "sets": 3,
              "reps": "10–15",
              "notes": "Knees down when form slips"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 4,
              "reps": "10–12",
              "notes": "Each arm",
              "perSide": true
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "10–12"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Resistance Band Face Pulls",
              "sets": 3,
              "reps": "15"
            }
          ]
        },
        {
          "day": 3,
          "title": "Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Treadmill: incline 11–13 · speed 3–5 km/h. No treadmill? Brisk walk up hills or stairs."
            }
          ]
        },
        {
          "day": 4,
          "title": "Lower B · Squat &amp; Shape",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Sumo Squats",
              "sets": 4,
              "reps": "10–12",
              "notes": "Heavy dumbbell between the legs · 90 sec rest"
            },
            {
              "name": "B-Stance Hip Thrusts",
              "sets": 3,
              "reps": "10–12",
              "notes": "Each side · dumbbell on the hip",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 3,
              "reps": "10",
              "notes": "Chair height · each leg",
              "perSide": true
            },
            {
              "name": "Curtsy Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Each leg",
              "perSide": true
            },
            {
              "name": "Side Plank Hip Lifts",
              "sets": 2,
              "reps": "10",
              "notes": "Each side",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "45 s"
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper B · Press, Pull &amp; Arms",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "On a bench or the floor"
            },
            {
              "name": "Resistance Band Rows",
              "sets": 4,
              "reps": "12–15",
              "notes": "Pause 1 s at the back"
            },
            {
              "name": "Arnold Press",
              "sets": 3,
              "reps": "10"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Resistance Band Pull-Aparts",
              "sets": 2,
              "reps": "15–20"
            },
            {
              "name": "Band Bicep Curls",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Tricep Extensions",
              "sets": 2,
              "reps": "12–15"
            }
          ]
        },
        {
          "day": 6,
          "title": "Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Treadmill: incline 11–13 · speed 3–5 km/h. No treadmill? Brisk walk up hills or stairs."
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
          "title": "Lower A · Glute Max",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Benchmark · Hip Thrust 8RM",
              "sets": 1,
              "reps": "8",
              "notes": "Build up to a heavy, clean set of 8 with a full lockout. Log the weight."
            },
            {
              "name": "Hip Thrusts",
              "sets": 3,
              "reps": "8–10",
              "notes": "Shoulders on the sofa or bench, dumbbell on the hips · pause 2 s · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlifts",
              "sets": 2,
              "reps": "10–12",
              "notes": "90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "10",
              "notes": "Back foot on the chair · each leg",
              "perSide": true
            },
            {
              "name": "Seated Band Abductions",
              "sets": 2,
              "reps": "20"
            },
            {
              "name": "Frog Pumps",
              "sets": 2,
              "reps": "20–30"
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
          "day": 2,
          "title": "Upper A · Back &amp; Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Benchmark · Max Pull-Ups",
              "sets": 1,
              "reps": "Max",
              "notes": "Assisted counts — note the band or machine setting."
            },
            {
              "name": "Push-Ups",
              "sets": 2,
              "reps": "10–15",
              "notes": "Knees down when form slips"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10–12",
              "notes": "Each arm",
              "perSide": true
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "10–12"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Resistance Band Face Pulls",
              "sets": 2,
              "reps": "15"
            }
          ]
        },
        {
          "day": 3,
          "title": "Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Treadmill: incline 11–13 · speed 3–5 km/h. No treadmill? Brisk walk up hills or stairs."
            }
          ]
        },
        {
          "day": 4,
          "title": "Lower B · Squat &amp; Shape",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Benchmark · Plank Hold",
              "sets": 1,
              "reps": "Max s",
              "notes": "Hold with perfect form — stop when the hips sag."
            },
            {
              "name": "Benchmark · 1-Minute Squats",
              "sets": 1,
              "reps": "Max",
              "notes": "As many full bodyweight squats as you can in 60 seconds."
            },
            {
              "name": "Sumo Squats",
              "sets": 3,
              "reps": "10–12",
              "notes": "Heavy dumbbell between the legs · 90 sec rest"
            },
            {
              "name": "B-Stance Hip Thrusts",
              "sets": 2,
              "reps": "10–12",
              "notes": "Each side · dumbbell on the hip",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 2,
              "reps": "10",
              "notes": "Chair height · each leg",
              "perSide": true
            },
            {
              "name": "Curtsy Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Each leg",
              "perSide": true
            },
            {
              "name": "Side Plank Hip Lifts",
              "sets": 2,
              "reps": "10",
              "notes": "Each side",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "45 s"
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper B · Press, Pull &amp; Arms",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "On a bench or the floor"
            },
            {
              "name": "Resistance Band Rows",
              "sets": 3,
              "reps": "12–15",
              "notes": "Pause 1 s at the back"
            },
            {
              "name": "Arnold Press",
              "sets": 2,
              "reps": "10"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Resistance Band Pull-Aparts",
              "sets": 2,
              "reps": "15–20"
            },
            {
              "name": "Band Bicep Curls",
              "sets": 2,
              "reps": "12–15"
            },
            {
              "name": "Tricep Extensions",
              "sets": 2,
              "reps": "12–15"
            }
          ]
        },
        {
          "day": 6,
          "title": "Incline Walk",
          "type": "cardio",
          "exercises": [
            {
              "name": "Incline Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Treadmill: incline 11–13 · speed 3–5 km/h. No treadmill? Brisk walk up hills or stairs."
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
          "title": "Lower A · Glute Max",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Hip Thrusts",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · Shoulders on the sofa or bench, dumbbell on the hips · pause 2 s · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlifts",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · 90 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Back foot on the chair · each leg",
              "perSide": true
            },
            {
              "name": "Seated Band Abductions",
              "sets": 2,
              "reps": "20",
              "notes": "Reset · easy, smooth reps"
            },
            {
              "name": "Frog Pumps",
              "sets": 1,
              "reps": "20–30",
              "notes": "Reset · easy, smooth reps"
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
          "day": 2,
          "title": "Upper A · Back &amp; Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Push-Ups",
              "sets": 2,
              "reps": "10–15",
              "notes": "Reset · easy, smooth reps · Knees down when form slips"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Each arm",
              "perSide": true
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 1,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight"
            },
            {
              "name": "Resistance Band Face Pulls",
              "sets": 2,
              "reps": "15",
              "notes": "Reset · easy, smooth reps"
            }
          ]
        },
        {
          "day": 3,
          "title": "Active Recovery",
          "type": "rest",
          "exercises": []
        },
        {
          "day": 4,
          "title": "Lower B · Squat &amp; Shape",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Sumo Squats",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Heavy dumbbell between the legs · 90 sec rest"
            },
            {
              "name": "B-Stance Hip Thrusts",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Each side · dumbbell on the hip",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · easy, smooth reps · Chair height · each leg",
              "perSide": true
            },
            {
              "name": "Curtsy Lunges",
              "sets": 1,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Each leg",
              "perSide": true
            },
            {
              "name": "Side Plank Hip Lifts",
              "sets": 1,
              "reps": "10",
              "notes": "Reset · easy, smooth reps · Each side",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 1,
              "reps": "45 s"
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper B · Press, Pull &amp; Arms",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "5 min",
              "notes": "Glute bridges, band walks, arm circles"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · On a bench or the floor"
            },
            {
              "name": "Resistance Band Rows",
              "sets": 2,
              "reps": "12–15",
              "notes": "Reset · easy, smooth reps · Pause 1 s at the back"
            },
            {
              "name": "Arnold Press",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 1,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight"
            },
            {
              "name": "Resistance Band Pull-Aparts",
              "sets": 1,
              "reps": "15–20",
              "notes": "Reset · easy, smooth reps"
            },
            {
              "name": "Band Bicep Curls",
              "sets": 1,
              "reps": "12–15",
              "notes": "Reset · easy, smooth reps"
            },
            {
              "name": "Tricep Extensions",
              "sets": 1,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight"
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
