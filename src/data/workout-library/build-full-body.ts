import type { Program } from "./types";

export const buildFullBody: Program = {
  "meta": {
    "id": "build-full-body",
    "title": "Full Body ×3",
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
    "daysPerWeek": 3,
    "refined": false,
    "purchasable": true
  },
  "focus": "Learn every lift with clean reps. Stop each set with 2–3 good reps left; start near the bottom of each rep range.",
  "goalStatement": "Learn every lift with clean reps. Stop each set with 2–3 good reps left; start near the bottom of each rep range.",
  "overview": "Foundation (weeks 1–3); Build (weeks 4–6); Peak (weeks 7–9); Peak &amp; Test (weeks 9); Reset Week (weeks 10)",
  "weeklyStructure": [
    {
      "day": 1,
      "focus": "Full Body A · Squat, Press &amp; Pull"
    },
    {
      "day": 2,
      "focus": "Recovery"
    },
    {
      "day": 3,
      "focus": "Full Body B · Legs, Row &amp; Shoulders"
    },
    {
      "day": 4,
      "focus": "Recovery"
    },
    {
      "day": 5,
      "focus": "Full Body C · Hinge, Incline &amp; Carry"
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
          "title": "Full Body A · Squat, Press &amp; Pull",
          "type": "strength",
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
              "reps": "10",
              "notes": "Elbows inside the knees, sit between the heels, chest proud · 120 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Lat Pulldown · no rest, straight to A2 · Shoulder blades pinned, 2 s down"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · Chest up, elbows to your ribs · 90 sec rest after A2"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 2,
              "reps": "10",
              "notes": "Soft knees, hips back, dumbbells close to the legs · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15",
              "notes": "B1 · superset with Dead Bug · no rest, straight to B2 · Lead with the elbows, no swinging"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "6",
              "notes": "B2 · Core · lower back stays pressed down · each side · 60 sec rest after B2",
              "perSide": true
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
          "title": "Full Body B · Legs, Row &amp; Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "12",
              "notes": "Feet shoulder-width, lower until the hips start to tuck · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "10",
              "notes": "Tall chest, pull to the belly button, pause · 90 sec rest"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "10",
              "notes": "Ribs down, press up and slightly in · 90 sec rest"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "8",
              "notes": "A1 · superset with Plank · no rest, straight to A2 · Step BACK, front knee tracks over the toes · each leg",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "30 s",
              "notes": "A2 · Core · squeeze glutes, push the floor away · 90 sec rest after A2"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "12–15",
              "notes": "B1 · superset with Dumbbell Curls · no rest, straight to B2 · Elbows pinned to your sides"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "12–15",
              "notes": "B2 · No swinging, full stretch at the bottom · 60 sec rest after B2"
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
          "title": "Full Body C · Hinge, Incline &amp; Carry",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "10",
              "notes": "Barbell or dumbbells: hips back, bar close, neutral back · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Single-Arm Dumbbell Rows · no rest, straight to A2 · 30° bench, 2 s down"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "A2 · Hand on bench, flat back, elbow to the hip · each arm · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 2,
              "reps": "8",
              "notes": "Knee-height box, drive through the whole foot · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Face Pulls",
              "sets": 2,
              "reps": "15",
              "notes": "Pull to the eyes, thumbs back · 60 sec rest"
            },
            {
              "name": "Farmer Carry",
              "sets": 2,
              "reps": "30 s",
              "notes": "Core · heavy dumbbells, tall posture, small fast steps · 60 sec rest"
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
          "title": "Full Body A · Squat, Press &amp; Pull",
          "type": "strength",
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
              "reps": "8–10",
              "notes": "Elbows inside the knees, sit between the heels, chest proud · 120 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "A1 · superset with Lat Pulldown · no rest, straight to A2 · Shoulder blades pinned, 2 s down"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "8–12",
              "notes": "A2 · Chest up, elbows to your ribs · 90 sec rest after A2"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 3,
              "reps": "10",
              "notes": "Soft knees, hips back, dumbbells close to the legs · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15",
              "notes": "B1 · superset with Dead Bug · no rest, straight to B2 · Lead with the elbows, no swinging"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "8",
              "notes": "B2 · Core · lower back stays pressed down · each side · 60 sec rest after B2",
              "perSide": true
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
          "title": "Full Body B · Legs, Row &amp; Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "Feet shoulder-width, lower until the hips start to tuck · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "8–12",
              "notes": "Tall chest, pull to the belly button, pause · 90 sec rest"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8–12",
              "notes": "Ribs down, press up and slightly in · 90 sec rest"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "A1 · superset with Plank · no rest, straight to A2 · Step BACK, front knee tracks over the toes · each leg",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "40 s",
              "notes": "A2 · Core · squeeze glutes, push the floor away · 90 sec rest after A2"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "12–15",
              "notes": "B1 · superset with Dumbbell Curls · no rest, straight to B2 · Elbows pinned to your sides"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "12–15",
              "notes": "B2 · No swinging, full stretch at the bottom · 60 sec rest after B2"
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
          "title": "Full Body C · Hinge, Incline &amp; Carry",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "8–10",
              "notes": "Barbell or dumbbells: hips back, bar close, neutral back · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "8–12",
              "notes": "A1 · superset with Single-Arm Dumbbell Rows · no rest, straight to A2 · 30° bench, 2 s down"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "10–12",
              "notes": "A2 · Hand on bench, flat back, elbow to the hip · each arm · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 2,
              "reps": "10",
              "notes": "Knee-height box, drive through the whole foot · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Face Pulls",
              "sets": 2,
              "reps": "15",
              "notes": "Pull to the eyes, thumbs back · 60 sec rest"
            },
            {
              "name": "Farmer Carry",
              "sets": 2,
              "reps": "40 s",
              "notes": "Core · heavy dumbbells, tall posture, small fast steps · 60 sec rest"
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
          "title": "Full Body A · Squat, Press &amp; Pull",
          "type": "strength",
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
              "reps": "8",
              "notes": "Elbows inside the knees, sit between the heels, chest proud · 120 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 4,
              "reps": "8",
              "notes": "A1 · superset with Lat Pulldown · no rest, straight to A2 · Shoulder blades pinned, 2 s down"
            },
            {
              "name": "Lat Pulldown",
              "sets": 4,
              "reps": "8–10",
              "notes": "A2 · Chest up, elbows to your ribs · 90 sec rest after A2"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 3,
              "reps": "8–10",
              "notes": "Soft knees, hips back, dumbbells close to the legs · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15",
              "notes": "B1 · superset with Dead Bug · no rest, straight to B2 · Lead with the elbows, no swinging"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "10",
              "notes": "B2 · Core · lower back stays pressed down · each side · 60 sec rest after B2",
              "perSide": true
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
          "title": "Full Body B · Legs, Row &amp; Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Leg Press",
              "sets": 4,
              "reps": "8–10",
              "notes": "Feet shoulder-width, lower until the hips start to tuck · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "8–10",
              "notes": "Tall chest, pull to the belly button, pause · 90 sec rest"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "Ribs down, press up and slightly in · 90 sec rest"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "A1 · superset with Plank · no rest, straight to A2 · Step BACK, front knee tracks over the toes · each leg",
              "perSide": true
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "45 s",
              "notes": "A2 · Core · squeeze glutes, push the floor away · 90 sec rest after A2"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "12–15",
              "notes": "B1 · superset with Dumbbell Curls · no rest, straight to B2 · Elbows pinned to your sides"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "12–15",
              "notes": "B2 · No swinging, full stretch at the bottom · 60 sec rest after B2"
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
          "title": "Full Body C · Hinge, Incline &amp; Carry",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 4,
              "reps": "8",
              "notes": "Barbell or dumbbells: hips back, bar close, neutral back · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "A1 · superset with Single-Arm Dumbbell Rows · no rest, straight to A2 · 30° bench, 2 s down"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "8–10",
              "notes": "A2 · Hand on bench, flat back, elbow to the hip · each arm · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 2,
              "reps": "10",
              "notes": "Knee-height box, drive through the whole foot · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Face Pulls",
              "sets": 2,
              "reps": "15",
              "notes": "Pull to the eyes, thumbs back · 60 sec rest"
            },
            {
              "name": "Farmer Carry",
              "sets": 2,
              "reps": "45 s",
              "notes": "Core · heavy dumbbells, tall posture, small fast steps · 60 sec rest"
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
          "title": "Full Body A · Squat, Press &amp; Pull",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Benchmark · Goblet Squat 10RM",
              "sets": 1,
              "reps": "10",
              "notes": "Heaviest dumbbell for 10 clean reps. Log the weight."
            },
            {
              "name": "Goblet Squat",
              "sets": 3,
              "reps": "8",
              "notes": "Elbows inside the knees, sit between the heels, chest proud · 120 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 3,
              "reps": "8",
              "notes": "Shoulder blades pinned, 2 s down · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "8–10",
              "notes": "Chest up, elbows to your ribs · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 3,
              "reps": "8–10",
              "notes": "Soft knees, hips back, dumbbells close to the legs · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15",
              "notes": "Lead with the elbows, no swinging · 60 sec rest"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "10",
              "notes": "Core · lower back stays pressed down · each side · 45 sec rest",
              "perSide": true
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
          "title": "Full Body B · Legs, Row &amp; Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Benchmark · Push-Up Max",
              "sets": 1,
              "reps": "Max",
              "notes": "Chest to fist height, body in one line. Stop when form breaks. Log the reps."
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "Feet shoulder-width, lower until the hips start to tuck · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 2,
              "reps": "8–10",
              "notes": "Tall chest, pull to the belly button, pause · 90 sec rest"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "Ribs down, press up and slightly in · 90 sec rest"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "10",
              "notes": "Step BACK, front knee tracks over the toes · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "12–15",
              "notes": "Elbows pinned to your sides · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "12–15",
              "notes": "No swinging, full stretch at the bottom · 60 sec rest"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "45 s",
              "notes": "Core · squeeze glutes, push the floor away · 45 sec rest"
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
          "title": "Full Body C · Hinge, Incline &amp; Carry",
          "type": "strength",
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
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "8",
              "notes": "Barbell or dumbbells: hips back, bar close, neutral back · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 2,
              "reps": "8–10",
              "notes": "30° bench, 2 s down · 90 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "8–10",
              "notes": "Hand on bench, flat back, elbow to the hip · each arm · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Step-Ups",
              "sets": 2,
              "reps": "10",
              "notes": "Knee-height box, drive through the whole foot · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Face Pulls",
              "sets": 2,
              "reps": "15",
              "notes": "Pull to the eyes, thumbs back · 60 sec rest"
            },
            {
              "name": "Farmer Carry",
              "sets": 2,
              "reps": "45 s",
              "notes": "Core · heavy dumbbells, tall posture, small fast steps · 60 sec rest"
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
          "title": "Full Body A · Squat, Press &amp; Pull",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Goblet Squat",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Elbows inside the knees, sit between the heels, chest proud · 120 sec rest"
            },
            {
              "name": "Dumbbell Bench Press",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Shoulder blades pinned, 2 s down · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Chest up, elbows to your ribs · 90 sec rest"
            },
            {
              "name": "Dumbbell Romanian Deadlift",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Soft knees, hips back, dumbbells close to the legs · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight · Lead with the elbows, no swinging · 60 sec rest"
            },
            {
              "name": "Dead Bug",
              "sets": 1,
              "reps": "6",
              "notes": "Core · lower back stays pressed down · each side · 45 sec rest",
              "perSide": true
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
          "title": "Full Body B · Legs, Row &amp; Shoulders",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "7 min",
              "notes": "The Code9 Warm-Up flow: torso swings ×10 · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each · 90/90 switches ×6 · dead hang 20–30 s"
            },
            {
              "name": "Leg Press",
              "sets": 2,
              "reps": "12",
              "notes": "Reset · ~60% of your usual weight · Feet shoulder-width, lower until the hips start to tuck · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Tall chest, pull to the belly button, pause · 90 sec rest"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Ribs down, press up and slightly in · 90 sec rest"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Step BACK, front knee tracks over the toes · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight · Elbows pinned to your sides · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight · No swinging, full stretch at the bottom · 60 sec rest"
            },
            {
              "name": "Plank",
              "sets": 1,
              "reps": "30 s",
              "notes": "Core · squeeze glutes, push the floor away · 45 sec rest"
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
