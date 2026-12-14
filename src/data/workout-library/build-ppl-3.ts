import type { Program } from "./types";

export const buildPpl3: Program = {
  "meta": {
    "id": "build-ppl-3",
    "title": "Push · Pull · Legs ×3",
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
      "focus": "Push · Chest, Shoulders &amp; Triceps"
    },
    {
      "day": 2,
      "focus": "Recovery"
    },
    {
      "day": 3,
      "focus": "Pull · Back, Rear Delts &amp; Biceps"
    },
    {
      "day": 4,
      "focus": "Recovery"
    },
    {
      "day": 5,
      "focus": "Legs · Quads, Hamstrings &amp; Glutes"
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
          "title": "Push · Chest, Shoulders &amp; Triceps",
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
              "sets": 3,
              "reps": "8",
              "notes": "Feet planted, shoulder blades back, bar to the lower chest · 150 sec rest"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "10",
              "notes": "Ribs down, full range · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "30° bench, 2 s down · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 3,
              "reps": "12–15",
              "notes": "Lead with the elbows · 60 sec rest"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 3,
              "reps": "10–12",
              "notes": "Elbows pinned · 60 sec rest"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "12",
              "notes": "A1 · superset with Cable Crunch · no rest, straight to A2 · Cable or dumbbell, full stretch"
            },
            {
              "name": "Cable Crunch",
              "sets": 2,
              "reps": "12–15",
              "notes": "A2 · Core · round the spine, hips still · 60 sec rest after A2"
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
          "title": "Pull · Back, Rear Delts &amp; Biceps",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Pull-Ups",
              "sets": 3,
              "reps": "6–8",
              "notes": "Full hang to chin over bar — use a band or the assisted machine if needed · 150 sec rest"
            },
            {
              "name": "Barbell Rows",
              "sets": 3,
              "reps": "10",
              "notes": "Hinge to ~45°, bar to the belly button · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "12",
              "notes": "Pause 1 s at the ribs · 90 sec rest"
            },
            {
              "name": "Cable Face Pulls",
              "sets": 3,
              "reps": "15",
              "notes": "Pull to the eyes, thumbs back · 60 sec rest"
            },
            {
              "name": "Barbell Curls",
              "sets": 3,
              "reps": "10",
              "notes": "Strict, no swing · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "12",
              "notes": "A1 · superset with Hanging Knee Raises · no rest, straight to A2 · Hammer grip"
            },
            {
              "name": "Hanging Knee Raises",
              "sets": 2,
              "reps": "8",
              "notes": "A2 · Core · no swinging, curl the hips up · 60 sec rest after A2"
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
          "title": "Legs · Quads, Hamstrings &amp; Glutes",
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
              "sets": 3,
              "reps": "8",
              "notes": "Brace, sit down between the hips, knees out · 150 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "10",
              "notes": "Hips back, bar close, neutral back · 150 sec rest"
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "12",
              "notes": "A1 · superset with Side Plank · no rest, straight to A2 · Full, controlled range"
            },
            {
              "name": "Side Plank",
              "sets": 3,
              "reps": "25 s",
              "notes": "A2 · Core · straight line ear to ankle · each side · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "12",
              "notes": "B1 · superset with Standing Calf Raises · no rest, straight to B2 · 3 s on the way back"
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "12–15",
              "notes": "B2 · Pause at the top and bottom · 60 sec rest after B2"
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
          "title": "Push · Chest, Shoulders &amp; Triceps",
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
              "reps": "6–8",
              "notes": "Feet planted, shoulder blades back, bar to the lower chest · 150 sec rest"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "Ribs down, full range · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "10",
              "notes": "30° bench, 2 s down · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 3,
              "reps": "12–15",
              "notes": "Lead with the elbows · 60 sec rest"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 3,
              "reps": "10–12",
              "notes": "Elbows pinned · 60 sec rest"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "12",
              "notes": "A1 · superset with Cable Crunch · no rest, straight to A2 · Cable or dumbbell, full stretch"
            },
            {
              "name": "Cable Crunch",
              "sets": 2,
              "reps": "12–15",
              "notes": "A2 · Core · round the spine, hips still · 60 sec rest after A2"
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
          "title": "Pull · Back, Rear Delts &amp; Biceps",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Pull-Ups",
              "sets": 4,
              "reps": "6–10",
              "notes": "Full hang to chin over bar — use a band or the assisted machine if needed · 150 sec rest"
            },
            {
              "name": "Barbell Rows",
              "sets": 3,
              "reps": "8",
              "notes": "Hinge to ~45°, bar to the belly button · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "10",
              "notes": "Pause 1 s at the ribs · 90 sec rest"
            },
            {
              "name": "Cable Face Pulls",
              "sets": 3,
              "reps": "15",
              "notes": "Pull to the eyes, thumbs back · 60 sec rest"
            },
            {
              "name": "Barbell Curls",
              "sets": 3,
              "reps": "8–10",
              "notes": "Strict, no swing · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "12",
              "notes": "A1 · superset with Hanging Knee Raises · no rest, straight to A2 · Hammer grip"
            },
            {
              "name": "Hanging Knee Raises",
              "sets": 2,
              "reps": "10",
              "notes": "A2 · Core · no swinging, curl the hips up · 60 sec rest after A2"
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
          "title": "Legs · Quads, Hamstrings &amp; Glutes",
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
              "notes": "Brace, sit down between the hips, knees out · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "8",
              "notes": "Hips back, bar close, neutral back · 150 sec rest"
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "A1 · superset with Side Plank · no rest, straight to A2 · Full, controlled range"
            },
            {
              "name": "Side Plank",
              "sets": 3,
              "reps": "35 s",
              "notes": "A2 · Core · straight line ear to ankle · each side · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "10–12",
              "notes": "B1 · superset with Standing Calf Raises · no rest, straight to B2 · 3 s on the way back"
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "12–15",
              "notes": "B2 · Pause at the top and bottom · 60 sec rest after B2"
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
          "title": "Push · Chest, Shoulders &amp; Triceps",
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
              "reps": "5–6",
              "notes": "Feet planted, shoulder blades back, bar to the lower chest · 180 sec rest"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 3,
              "reps": "8",
              "notes": "Ribs down, full range · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "30° bench, 2 s down · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 3,
              "reps": "12–15",
              "notes": "Lead with the elbows · 60 sec rest"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "10–12",
              "notes": "Elbows pinned · 60 sec rest"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "12",
              "notes": "A1 · superset with Cable Crunch · no rest, straight to A2 · Cable or dumbbell, full stretch"
            },
            {
              "name": "Cable Crunch",
              "sets": 2,
              "reps": "12–15",
              "notes": "A2 · Core · round the spine, hips still · 60 sec rest after A2"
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
          "title": "Pull · Back, Rear Delts &amp; Biceps",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Pull-Ups",
              "sets": 4,
              "reps": "6–8",
              "notes": "Full hang to chin over bar — use a band or the assisted machine if needed · 150 sec rest"
            },
            {
              "name": "Barbell Rows",
              "sets": 3,
              "reps": "6–8",
              "notes": "Hinge to ~45°, bar to the belly button · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "10",
              "notes": "Pause 1 s at the ribs · 90 sec rest"
            },
            {
              "name": "Cable Face Pulls",
              "sets": 3,
              "reps": "15",
              "notes": "Pull to the eyes, thumbs back · 60 sec rest"
            },
            {
              "name": "Barbell Curls",
              "sets": 3,
              "reps": "8",
              "notes": "Strict, no swing · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "12",
              "notes": "A1 · superset with Hanging Knee Raises · no rest, straight to A2 · Hammer grip"
            },
            {
              "name": "Hanging Knee Raises",
              "sets": 2,
              "reps": "12",
              "notes": "A2 · Core · no swinging, curl the hips up · 60 sec rest after A2"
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
          "title": "Legs · Quads, Hamstrings &amp; Glutes",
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
              "notes": "Brace, sit down between the hips, knees out · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "6–8",
              "notes": "Hips back, bar close, neutral back · 150 sec rest"
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "10",
              "notes": "A1 · superset with Side Plank · no rest, straight to A2 · Full, controlled range"
            },
            {
              "name": "Side Plank",
              "sets": 3,
              "reps": "45 s",
              "notes": "A2 · Core · straight line ear to ankle · each side · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "10",
              "notes": "B1 · superset with Standing Calf Raises · no rest, straight to B2 · 3 s on the way back"
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "12–15",
              "notes": "B2 · Pause at the top and bottom · 60 sec rest after B2"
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
          "title": "Push · Chest, Shoulders &amp; Triceps",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Benchmark · Bench Press 6RM",
              "sets": 1,
              "reps": "6",
              "notes": "Heaviest clean set of 6 with a spotter or safety bars. Log the weight."
            },
            {
              "name": "Barbell Bench Press",
              "sets": 3,
              "reps": "5–6",
              "notes": "Feet planted, shoulder blades back, bar to the lower chest · 180 sec rest"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "8",
              "notes": "Ribs down, full range · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "8–10",
              "notes": "30° bench, 2 s down · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 3,
              "reps": "12–15",
              "notes": "Lead with the elbows · 60 sec rest"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 3,
              "reps": "10–12",
              "notes": "Elbows pinned · 60 sec rest"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "12",
              "notes": "Cable or dumbbell, full stretch · 60 sec rest"
            },
            {
              "name": "Cable Crunch",
              "sets": 2,
              "reps": "12–15",
              "notes": "Core · round the spine, hips still · 45 sec rest"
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
          "title": "Pull · Back, Rear Delts &amp; Biceps",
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
              "notes": "Strict reps from a dead hang. Log the reps (assisted counts — note the band)."
            },
            {
              "name": "Pull-Ups",
              "sets": 3,
              "reps": "6–8",
              "notes": "Full hang to chin over bar — use a band or the assisted machine if needed · 150 sec rest"
            },
            {
              "name": "Barbell Rows",
              "sets": 2,
              "reps": "6–8",
              "notes": "Hinge to ~45°, bar to the belly button · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "10",
              "notes": "Pause 1 s at the ribs · 90 sec rest"
            },
            {
              "name": "Cable Face Pulls",
              "sets": 3,
              "reps": "15",
              "notes": "Pull to the eyes, thumbs back · 60 sec rest"
            },
            {
              "name": "Barbell Curls",
              "sets": 3,
              "reps": "8",
              "notes": "Strict, no swing · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "12",
              "notes": "Hammer grip · 60 sec rest"
            },
            {
              "name": "Hanging Knee Raises",
              "sets": 2,
              "reps": "12",
              "notes": "Core · no swinging, curl the hips up · 45 sec rest"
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
          "title": "Legs · Quads, Hamstrings &amp; Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, lower focus: 3 min easy bike · leg swings ×10 each · cossack squats ×5 each · lunge to world’s greatest stretch ×3 each"
            },
            {
              "name": "Benchmark · Back Squat 6RM",
              "sets": 1,
              "reps": "6",
              "notes": "Heaviest clean set of 6 to depth, with safety bars. Log the weight."
            },
            {
              "name": "Back Squat",
              "sets": 3,
              "reps": "5–6",
              "notes": "Brace, sit down between the hips, knees out · 180 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 2,
              "reps": "6–8",
              "notes": "Hips back, bar close, neutral back · 150 sec rest"
            },
            {
              "name": "Leg Press",
              "sets": 3,
              "reps": "10",
              "notes": "Full, controlled range · 120 sec rest"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "10",
              "notes": "3 s on the way back · 60 sec rest"
            },
            {
              "name": "Standing Calf Raises",
              "sets": 3,
              "reps": "12–15",
              "notes": "Pause at the top and bottom · 60 sec rest"
            },
            {
              "name": "Side Plank",
              "sets": 2,
              "reps": "45 s",
              "notes": "Core · straight line ear to ankle · each side · 45 sec rest",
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
          "title": "Push · Chest, Shoulders &amp; Triceps",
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
              "reps": "8",
              "notes": "Reset · ~60% of your usual weight · Feet planted, shoulder blades back, bar to the lower chest · 150 sec rest"
            },
            {
              "name": "Seated Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Ribs down, full range · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · 30° bench, 2 s down · 90 sec rest"
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight · Lead with the elbows · 60 sec rest"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Elbows pinned · 60 sec rest"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "12",
              "notes": "Reset · ~60% of your usual weight · Cable or dumbbell, full stretch · 60 sec rest"
            },
            {
              "name": "Cable Crunch",
              "sets": 1,
              "reps": "12–15",
              "notes": "Core · round the spine, hips still · 45 sec rest"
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
          "title": "Pull · Back, Rear Delts &amp; Biceps",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "The Code9 Warm-Up flow, upper focus: 3 min easy row or bike · arm swings and torso swings ×10 · band pull-aparts ×15 · one light set of the first lift"
            },
            {
              "name": "Pull-Ups",
              "sets": 2,
              "reps": "6–8",
              "notes": "Reset · ~60% of your usual weight · Full hang to chin over bar — use a band or the assisted machine if needed · 150 sec rest"
            },
            {
              "name": "Barbell Rows",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Hinge to ~45°, bar to the belly button · 120 sec rest"
            },
            {
              "name": "Seated Cable Row",
              "sets": 2,
              "reps": "12",
              "notes": "Reset · ~60% of your usual weight · Pause 1 s at the ribs · 90 sec rest"
            },
            {
              "name": "Cable Face Pulls",
              "sets": 2,
              "reps": "15",
              "notes": "Reset · ~60% of your usual weight · Pull to the eyes, thumbs back · 60 sec rest"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "10",
              "notes": "Reset · ~60% of your usual weight · Strict, no swing · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "12",
              "notes": "Reset · ~60% of your usual weight · Hammer grip · 60 sec rest"
            },
            {
              "name": "Hanging Knee Raises",
              "sets": 1,
              "reps": "8",
              "notes": "Core · no swinging, curl the hips up · 45 sec rest"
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
