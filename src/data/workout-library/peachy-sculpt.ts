import type { Program } from "./types";

export const peachySculpt: Program = {
  "meta": {
    "id": "peachy-sculpt",
    "title": "Peachy Sculpt",
    "weeks": 9,
    "level": "intermediate",
    "goals": [
      "muscle-gain"
    ],
    "equipment": "full-gym",
    "primaryCategory": "Peachy",
    "personaTags": [],
    "source": "Code9 Fitness",
    "copyright": "© Code9 Fitness (C9F)",
    "daysPerWeek": 5,
    "refined": false,
    "purchasable": true
  },
  "focus": "Learn the hip thrust, RDL and leg-curl grooves. Stop every set with 2–3 good reps left, start near the bottom of each rep range.",
  "goalStatement": "Learn the hip thrust, RDL and leg-curl grooves. Stop every set with 2–3 good reps left, start near the bottom of each rep range.",
  "overview": "Foundation (weeks 1–3); Overload (weeks 4–6); Sculpt (weeks 7–9); Peak &amp; Test (weeks 9); Reset Week (weeks 10)",
  "weeklyStructure": [
    {
      "day": 1,
      "focus": "Lower A · Glute Strength &amp; Projection"
    },
    {
      "day": 2,
      "focus": "Upper A · Back, Chest, Shoulders &amp; Arms"
    },
    {
      "day": 3,
      "focus": "Recovery"
    },
    {
      "day": 4,
      "focus": "Lower B · Hamstrings &amp; Lower Glutes"
    },
    {
      "day": 5,
      "focus": "Upper B · Shoulders, Back, Chest &amp; Core"
    },
    {
      "day": 6,
      "focus": "Lower C · Glute Volume &amp; Outer Glutes"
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
      "focus": "Learn the hip thrust, RDL and leg-curl grooves. Stop every set with 2–3 good reps left, start near the bottom of each rep range.",
      "days": [
        {
          "day": 1,
          "title": "Lower A · Glute Strength &amp; Projection",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "8–10",
              "notes": "Pause 1–2 s at lockout, ribs down · 150 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "8–10",
              "notes": "Soft knees, hips back, bar close · 120 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8–10",
              "notes": "A1 · superset with Dead Bug · no rest, straight to A2 · Lean slightly forward for glute bias · each leg",
              "perSide": true
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "8",
              "notes": "A2 · Core & lower back · lower back stays pressed down · each side · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Seated Hip Abduction",
              "sets": 2,
              "reps": "15–25",
              "notes": "B1 · superset with Side Plank · no rest, straight to B2 · Machine or band · lean forward slightly"
            },
            {
              "name": "Side Plank",
              "sets": 2,
              "reps": "25 s",
              "notes": "B2 · Core & lower back · straight line ear to ankle · each side · 60 sec rest after B2",
              "perSide": true
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper A · Back, Chest, Shoulders &amp; Arms",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "5 min rower · band pull-aparts ×15, arm circles, one light set of the first exercise"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "10–12",
              "notes": "Chest up, elbows to ribs · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 3,
              "reps": "10–12",
              "notes": "A1 · superset with Single-Arm Dumbbell Rows · no rest, straight to A2 · 30° bench, 2 s down"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 3,
              "reps": "8–12",
              "notes": "A2 · Hand on bench, back flat · each arm · 120 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–20",
              "notes": "B1 · superset with Cable Crunch · no rest, straight to B2 · Lead with the elbows"
            },
            {
              "name": "Cable Crunch",
              "sets": 2,
              "reps": "10–15",
              "notes": "B2 · Core & lower back · round the spine, hips stay still · 60 sec rest after B2"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "10–15",
              "notes": "C1 · superset with Dumbbell Curls · no rest, straight to C2 · Elbows pinned"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "10–15",
              "notes": "C2 · No swinging · 60 sec rest after C2"
            },
            {
              "name": "Bird Dog",
              "sets": 2,
              "reps": "8",
              "notes": "Core & lower back · reach long, hips level, 2 s hold · each side · 45 sec rest",
              "perSide": true
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails · straight after your last set"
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
          "title": "Lower B · Hamstrings &amp; Lower Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "10–12",
              "notes": "3 s on the way back up · 90 sec rest"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "8–10",
              "notes": "Step BACK with a long stride, torso slightly forward · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Suitcase Deadlift",
              "sets": 2,
              "reps": "8",
              "notes": "A1 · superset with Hollow Hold · no rest, straight to A2 · Core & lower back · one dumbbell, stay tall, don't lean · each side",
              "perSide": true
            },
            {
              "name": "Hollow Hold",
              "sets": 2,
              "reps": "20 s",
              "notes": "A2 · Core & lower back · lower back on the floor, bend the knees to make it easier · 60 sec rest after A2"
            },
            {
              "name": "45° Hyperextensions",
              "sets": 3,
              "reps": "10–15",
              "notes": "B1 · superset with Cable Kickbacks · no rest, straight to B2 · Hamstring-biased: slight knee bend, hinge at the hips, finish in line — don't arch"
            },
            {
              "name": "Cable Kickbacks",
              "sets": 3,
              "reps": "12–15",
              "notes": "B2 · Squeeze 1 s at the top · each leg · 90 sec rest after B2",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper B · Shoulders, Back, Chest &amp; Core",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "5 min rower · band pull-aparts ×15, arm circles, one light set of the first exercise"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "10–12",
              "notes": "Pause at the ribs · 120 sec rest"
            },
            {
              "name": "Chest Press Machine",
              "sets": 3,
              "reps": "10–12",
              "notes": "Full range, 2 s down · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "10–12",
              "notes": "A1 · superset with Dumbbell Shoulder Press · no rest, straight to A2 · Neutral grip"
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "8–12",
              "notes": "A2 · Seated, ribs down · 90 sec rest after A2"
            },
            {
              "name": "Cable Face Pulls",
              "sets": 2,
              "reps": "12–20",
              "notes": "B1 · superset with Ab Wheel Rollouts · no rest, straight to B2 · Rear delts: pull to the eyes, thumbs back"
            },
            {
              "name": "Ab Wheel Rollouts",
              "sets": 2,
              "reps": "6–8",
              "notes": "B2 · Core & lower back · kneeling, only as far as your lower back stays neutral · 60 sec rest after B2"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "10–15",
              "notes": "C1 · superset with Barbell Curls · no rest, straight to C2 · Cable or dumbbell"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "10–15",
              "notes": "C2 · Strict · 60 sec rest after C2"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails · straight after your last set"
            }
          ]
        },
        {
          "day": 6,
          "title": "Lower C · Glute Volume &amp; Outer Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "B-Stance Hip Thrusts",
              "sets": 2,
              "reps": "10–12",
              "notes": "Front foot does the work · each side · 90 sec rest",
              "perSide": true
            },
            {
              "name": "High Box Step-Ups",
              "sets": 2,
              "reps": "8–12",
              "notes": "A1 · superset with Seated Leg Curl · no rest, straight to A2 · Knee-height box, drive through the heel, no push-off · each leg",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "12–15",
              "notes": "A2 · Lighter, 1 s squeeze · 90 sec rest after A2"
            },
            {
              "name": "Cable Kickbacks",
              "sets": 2,
              "reps": "12–15",
              "notes": "B1 · superset with Superman · no rest, straight to B2 · Slight forward lean · each leg",
              "perSide": true
            },
            {
              "name": "Superman",
              "sets": 2,
              "reps": "10–12",
              "notes": "B2 · Core & lower back · lift chest and legs a few cm, 2 s hold · 60 sec rest after B2"
            },
            {
              "name": "Seated Hip Abduction",
              "sets": 2,
              "reps": "15–25",
              "notes": "C1 · superset with Plank · no rest, straight to C2 · Last set: 10 partial reps at the end"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "40 s",
              "notes": "C2 · Core & lower back · squeeze glutes, push the floor away · 60 sec rest after C2"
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
      "focus": "Double progression: add reps until every set hits the top of the range, then add weight. An extra hip-thrust set; B-stance thrusts go to 3 sets.",
      "days": [
        {
          "day": 1,
          "title": "Lower A · Glute Strength &amp; Projection",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 4,
              "reps": "6–10",
              "notes": "Pause 1–2 s at lockout, ribs down · 150 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "8–10",
              "notes": "Soft knees, hips back, bar close · 120 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8–10",
              "notes": "A1 · superset with Dead Bug · no rest, straight to A2 · Lean slightly forward for glute bias · each leg",
              "perSide": true
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "10",
              "notes": "A2 · Core & lower back · lower back stays pressed down · each side · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Seated Hip Abduction",
              "sets": 2,
              "reps": "15–25",
              "notes": "B1 · superset with Side Plank · no rest, straight to B2 · Machine or band · lean forward slightly"
            },
            {
              "name": "Side Plank",
              "sets": 2,
              "reps": "30 s",
              "notes": "B2 · Core & lower back · straight line ear to ankle · each side · 60 sec rest after B2",
              "perSide": true
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper A · Back, Chest, Shoulders &amp; Arms",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "5 min rower · band pull-aparts ×15, arm circles, one light set of the first exercise"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "8–12",
              "notes": "Chest up, elbows to ribs · 120 sec rest"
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
              "reps": "8–12",
              "notes": "A2 · Hand on bench, back flat · each arm · 120 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–20",
              "notes": "B1 · superset with Cable Crunch · no rest, straight to B2 · Lead with the elbows"
            },
            {
              "name": "Cable Crunch",
              "sets": 2,
              "reps": "10–15",
              "notes": "B2 · Core & lower back · round the spine, hips stay still · 60 sec rest after B2"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "10–15",
              "notes": "C1 · superset with Dumbbell Curls · no rest, straight to C2 · Elbows pinned"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "10–15",
              "notes": "C2 · No swinging · 60 sec rest after C2"
            },
            {
              "name": "Bird Dog",
              "sets": 2,
              "reps": "8",
              "notes": "Core & lower back · reach long, hips level, 2 s hold · each side · 45 sec rest",
              "perSide": true
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "25 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails · straight after your last set"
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
          "title": "Lower B · Hamstrings &amp; Lower Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "8–12",
              "notes": "3 s on the way back up · 90 sec rest"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "8–10",
              "notes": "Step BACK with a long stride, torso slightly forward · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Suitcase Deadlift",
              "sets": 2,
              "reps": "8",
              "notes": "A1 · superset with Hollow Hold · no rest, straight to A2 · Core & lower back · one dumbbell, stay tall, don't lean · each side",
              "perSide": true
            },
            {
              "name": "Hollow Hold",
              "sets": 2,
              "reps": "25 s",
              "notes": "A2 · Core & lower back · lower back on the floor, bend the knees to make it easier · 60 sec rest after A2"
            },
            {
              "name": "45° Hyperextensions",
              "sets": 3,
              "reps": "10–15",
              "notes": "B1 · superset with Cable Kickbacks · no rest, straight to B2 · Hamstring-biased: slight knee bend, hinge at the hips, finish in line — don't arch"
            },
            {
              "name": "Cable Kickbacks",
              "sets": 3,
              "reps": "12–15",
              "notes": "B2 · Squeeze 1 s at the top · each leg · 90 sec rest after B2",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper B · Shoulders, Back, Chest &amp; Core",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "5 min rower · band pull-aparts ×15, arm circles, one light set of the first exercise"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "8–12",
              "notes": "Pause at the ribs · 120 sec rest"
            },
            {
              "name": "Chest Press Machine",
              "sets": 3,
              "reps": "8–12",
              "notes": "Full range, 2 s down · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "10–12",
              "notes": "A1 · superset with Dumbbell Shoulder Press · no rest, straight to A2 · Neutral grip"
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "8–12",
              "notes": "A2 · Seated, ribs down · 90 sec rest after A2"
            },
            {
              "name": "Cable Face Pulls",
              "sets": 2,
              "reps": "12–20",
              "notes": "B1 · superset with Ab Wheel Rollouts · no rest, straight to B2 · Rear delts: pull to the eyes, thumbs back"
            },
            {
              "name": "Ab Wheel Rollouts",
              "sets": 2,
              "reps": "8–10",
              "notes": "B2 · Core & lower back · kneeling, only as far as your lower back stays neutral · 60 sec rest after B2"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "10–15",
              "notes": "C1 · superset with Barbell Curls · no rest, straight to C2 · Cable or dumbbell"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "10–15",
              "notes": "C2 · Strict · 60 sec rest after C2"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "25 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails · straight after your last set"
            }
          ]
        },
        {
          "day": 6,
          "title": "Lower C · Glute Volume &amp; Outer Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "B-Stance Hip Thrusts",
              "sets": 3,
              "reps": "10–12",
              "notes": "Front foot does the work · each side · 90 sec rest",
              "perSide": true
            },
            {
              "name": "High Box Step-Ups",
              "sets": 2,
              "reps": "8–12",
              "notes": "A1 · superset with Seated Leg Curl · no rest, straight to A2 · Knee-height box, drive through the heel, no push-off · each leg",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "12–15",
              "notes": "A2 · Lighter, 1 s squeeze · 90 sec rest after A2"
            },
            {
              "name": "Cable Kickbacks",
              "sets": 2,
              "reps": "12–15",
              "notes": "B1 · superset with Superman · no rest, straight to B2 · Slight forward lean · each leg",
              "perSide": true
            },
            {
              "name": "Superman",
              "sets": 2,
              "reps": "10–12",
              "notes": "B2 · Core & lower back · lift chest and legs a few cm, 2 s hold · 60 sec rest after B2"
            },
            {
              "name": "Seated Hip Abduction",
              "sets": 2,
              "reps": "15–25",
              "notes": "C1 · superset with Plank · no rest, straight to C2 · Last set: 10 partial reps at the end"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "45 s",
              "notes": "C2 · Core & lower back · squeeze glutes, push the floor away · 60 sec rest after C2"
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
      "focus": "Heaviest phase: hip thrusts and RDLs at 6–8. Week 8 is the hardest week — isolation sets may go to 0–1 reps left.",
      "days": [
        {
          "day": 1,
          "title": "Lower A · Glute Strength &amp; Projection",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 4,
              "reps": "6–8",
              "notes": "Pause 1–2 s at lockout, ribs down · 150 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 3,
              "reps": "6–8",
              "notes": "Soft knees, hips back, bar close · 120 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8–10",
              "notes": "A1 · superset with Dead Bug · no rest, straight to A2 · Lean slightly forward for glute bias · each leg",
              "perSide": true
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "10",
              "notes": "A2 · Core & lower back · lower back stays pressed down · each side · 90 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Seated Hip Abduction",
              "sets": 2,
              "reps": "15–25",
              "notes": "B1 · superset with Side Plank · no rest, straight to B2 · Machine or band · lean forward slightly"
            },
            {
              "name": "Side Plank",
              "sets": 2,
              "reps": "40 s",
              "notes": "B2 · Core & lower back · straight line ear to ankle · each side · 60 sec rest after B2",
              "perSide": true
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper A · Back, Chest, Shoulders &amp; Arms",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "5 min rower · band pull-aparts ×15, arm circles, one light set of the first exercise"
            },
            {
              "name": "Lat Pulldown",
              "sets": 3,
              "reps": "8–10",
              "notes": "Chest up, elbows to ribs · 120 sec rest"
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
              "reps": "8–12",
              "notes": "A2 · Hand on bench, back flat · each arm · 120 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–20",
              "notes": "B1 · superset with Cable Crunch · no rest, straight to B2 · Lead with the elbows"
            },
            {
              "name": "Cable Crunch",
              "sets": 2,
              "reps": "10–15",
              "notes": "B2 · Core & lower back · round the spine, hips stay still · 60 sec rest after B2"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "10–15",
              "notes": "C1 · superset with Dumbbell Curls · no rest, straight to C2 · Elbows pinned"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "10–15",
              "notes": "C2 · No swinging · 60 sec rest after C2"
            },
            {
              "name": "Bird Dog",
              "sets": 2,
              "reps": "8",
              "notes": "Core & lower back · reach long, hips level, 2 s hold · each side · 45 sec rest",
              "perSide": true
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails · straight after your last set"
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
          "title": "Lower B · Hamstrings &amp; Lower Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 3,
              "reps": "8–10",
              "notes": "3 s on the way back up · 90 sec rest"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "8–10",
              "notes": "Step BACK with a long stride, torso slightly forward · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Suitcase Deadlift",
              "sets": 2,
              "reps": "8",
              "notes": "A1 · superset with Hollow Hold · no rest, straight to A2 · Core & lower back · one dumbbell, stay tall, don't lean · each side",
              "perSide": true
            },
            {
              "name": "Hollow Hold",
              "sets": 2,
              "reps": "30 s",
              "notes": "A2 · Core & lower back · lower back on the floor, bend the knees to make it easier · 60 sec rest after A2"
            },
            {
              "name": "45° Hyperextensions",
              "sets": 3,
              "reps": "10–15",
              "notes": "B1 · superset with Cable Kickbacks · no rest, straight to B2 · Hamstring-biased: slight knee bend, hinge at the hips, finish in line — don't arch"
            },
            {
              "name": "Cable Kickbacks",
              "sets": 3,
              "reps": "12–15",
              "notes": "B2 · Squeeze 1 s at the top · each leg · 90 sec rest after B2",
              "perSide": true
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper B · Shoulders, Back, Chest &amp; Core",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "5 min rower · band pull-aparts ×15, arm circles, one light set of the first exercise"
            },
            {
              "name": "Seated Cable Row",
              "sets": 3,
              "reps": "8–10",
              "notes": "Pause at the ribs · 120 sec rest"
            },
            {
              "name": "Chest Press Machine",
              "sets": 3,
              "reps": "8–10",
              "notes": "Full range, 2 s down · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "10–12",
              "notes": "A1 · superset with Dumbbell Shoulder Press · no rest, straight to A2 · Neutral grip"
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "8–12",
              "notes": "A2 · Seated, ribs down · 90 sec rest after A2"
            },
            {
              "name": "Cable Face Pulls",
              "sets": 2,
              "reps": "12–20",
              "notes": "B1 · superset with Ab Wheel Rollouts · no rest, straight to B2 · Rear delts: pull to the eyes, thumbs back"
            },
            {
              "name": "Ab Wheel Rollouts",
              "sets": 2,
              "reps": "10–12",
              "notes": "B2 · Core & lower back · kneeling, only as far as your lower back stays neutral · 60 sec rest after B2"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "10–15",
              "notes": "C1 · superset with Barbell Curls · no rest, straight to C2 · Cable or dumbbell"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "10–15",
              "notes": "C2 · Strict · 60 sec rest after C2"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "30 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails · straight after your last set"
            }
          ]
        },
        {
          "day": 6,
          "title": "Lower C · Glute Volume &amp; Outer Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "B-Stance Hip Thrusts",
              "sets": 3,
              "reps": "10–12",
              "notes": "Front foot does the work · each side · 90 sec rest",
              "perSide": true
            },
            {
              "name": "High Box Step-Ups",
              "sets": 2,
              "reps": "8–12",
              "notes": "A1 · superset with Seated Leg Curl · no rest, straight to A2 · Knee-height box, drive through the heel, no push-off · each leg",
              "perSide": true
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "12–15",
              "notes": "A2 · Lighter, 1 s squeeze · 90 sec rest after A2"
            },
            {
              "name": "Cable Kickbacks",
              "sets": 2,
              "reps": "12–15",
              "notes": "B1 · superset with Superman · no rest, straight to B2 · Slight forward lean · each leg",
              "perSide": true
            },
            {
              "name": "Superman",
              "sets": 2,
              "reps": "10–12",
              "notes": "B2 · Core & lower back · lift chest and legs a few cm, 2 s hold · 60 sec rest after B2"
            },
            {
              "name": "Seated Hip Abduction",
              "sets": 2,
              "reps": "15–25",
              "notes": "C1 · superset with Plank · no rest, straight to C2 · Last set: 10 partial reps at the end"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "60 s",
              "notes": "C2 · Core & lower back · squeeze glutes, push the floor away · 60 sec rest after C2"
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
          "title": "Lower A · Glute Strength &amp; Projection",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Benchmark · Hip Thrust 8RM",
              "sets": 1,
              "reps": "8",
              "notes": "Build up to a heavy, clean set of 8 with a full lockout. Log the weight."
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 3,
              "reps": "6–8",
              "notes": "Pause 1–2 s at lockout, ribs down · 150 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 2,
              "reps": "6–8",
              "notes": "Soft knees, hips back, bar close · 120 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8–10",
              "notes": "Lean slightly forward for glute bias · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Hip Abduction",
              "sets": 2,
              "reps": "15–25",
              "notes": "Machine or band · lean forward slightly · 60 sec rest"
            },
            {
              "name": "Dead Bug",
              "sets": 2,
              "reps": "10",
              "notes": "Core & lower back · lower back stays pressed down · each side · 45 sec rest",
              "perSide": true
            },
            {
              "name": "Side Plank",
              "sets": 2,
              "reps": "40 s",
              "notes": "Core & lower back · straight line ear to ankle · each side · 45 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper A · Back, Chest, Shoulders &amp; Arms",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "5 min rower · band pull-aparts ×15, arm circles, one light set of the first exercise"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "8–10",
              "notes": "Chest up, elbows to ribs · 120 sec rest"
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
              "reps": "8–12",
              "notes": "A2 · Hand on bench, back flat · each arm · 120 sec rest after A2",
              "perSide": true
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–20",
              "notes": "B1 · superset with Cable Crunch · no rest, straight to B2 · Lead with the elbows"
            },
            {
              "name": "Cable Crunch",
              "sets": 2,
              "reps": "10–15",
              "notes": "B2 · Core & lower back · round the spine, hips stay still · 60 sec rest after B2"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "10–15",
              "notes": "C1 · superset with Dumbbell Curls · no rest, straight to C2 · Elbows pinned"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "10–15",
              "notes": "C2 · No swinging · 60 sec rest after C2"
            },
            {
              "name": "Bird Dog",
              "sets": 2,
              "reps": "8",
              "notes": "Core & lower back · reach long, hips level, 2 s hold · each side · 45 sec rest",
              "perSide": true
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails · straight after your last set"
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
          "title": "Lower B · Hamstrings &amp; Lower Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Benchmark · Back Extension Max",
              "sets": 1,
              "reps": "Max",
              "notes": "Bodyweight 45° back extensions, smooth reps, stop when form slips. Log the reps."
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "8–10",
              "notes": "3 s on the way back up · 90 sec rest"
            },
            {
              "name": "45° Hyperextensions",
              "sets": 2,
              "reps": "10–15",
              "notes": "Hamstring-biased: slight knee bend, hinge at the hips, finish in line — don't arch · 90 sec rest"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "8–10",
              "notes": "Step BACK with a long stride, torso slightly forward · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Kickbacks",
              "sets": 2,
              "reps": "12–15",
              "notes": "Squeeze 1 s at the top · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Suitcase Deadlift",
              "sets": 2,
              "reps": "8",
              "notes": "Core & lower back · one dumbbell, stay tall, don't lean · each side · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Hollow Hold",
              "sets": 2,
              "reps": "30 s",
              "notes": "Core & lower back · lower back on the floor, bend the knees to make it easier · 45 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper B · Shoulders, Back, Chest &amp; Core",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "5 min rower · band pull-aparts ×15, arm circles, one light set of the first exercise"
            },
            {
              "name": "Seated Cable Row",
              "sets": 2,
              "reps": "8–10",
              "notes": "Pause at the ribs · 120 sec rest"
            },
            {
              "name": "Chest Press Machine",
              "sets": 2,
              "reps": "8–10",
              "notes": "Full range, 2 s down · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "10–12",
              "notes": "A1 · superset with Dumbbell Shoulder Press · no rest, straight to A2 · Neutral grip"
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "8–12",
              "notes": "A2 · Seated, ribs down · 90 sec rest after A2"
            },
            {
              "name": "Cable Face Pulls",
              "sets": 2,
              "reps": "12–20",
              "notes": "B1 · superset with Ab Wheel Rollouts · no rest, straight to B2 · Rear delts: pull to the eyes, thumbs back"
            },
            {
              "name": "Ab Wheel Rollouts",
              "sets": 2,
              "reps": "10–12",
              "notes": "B2 · Core & lower back · kneeling, only as far as your lower back stays neutral · 60 sec rest after B2"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "10–15",
              "notes": "C1 · superset with Barbell Curls · no rest, straight to C2 · Cable or dumbbell"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "10–15",
              "notes": "C2 · Strict · 60 sec rest after C2"
            },
            {
              "name": "Incline Treadmill Walk",
              "sets": 1,
              "reps": "20 min",
              "notes": "Incline 9 to max · speed 3–5 km/h · tall posture, hands off the rails · straight after your last set"
            }
          ]
        },
        {
          "day": 6,
          "title": "Lower C · Glute Volume &amp; Outer Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Benchmark · Plank Hold",
              "sets": 1,
              "reps": "Max s",
              "notes": "Hold with perfect form — stop when the hips sag. Log the time."
            },
            {
              "name": "B-Stance Hip Thrusts",
              "sets": 2,
              "reps": "10–12",
              "notes": "Front foot does the work · each side · 90 sec rest",
              "perSide": true
            },
            {
              "name": "High Box Step-Ups",
              "sets": 2,
              "reps": "8–12",
              "notes": "Knee-height box, drive through the heel, no push-off · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Kickbacks",
              "sets": 2,
              "reps": "12–15",
              "notes": "Slight forward lean · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Hip Abduction",
              "sets": 2,
              "reps": "15–25",
              "notes": "Last set: 10 partial reps at the end · 60 sec rest"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "12–15",
              "notes": "Lighter, 1 s squeeze · 60 sec rest"
            },
            {
              "name": "Superman",
              "sets": 2,
              "reps": "10–12",
              "notes": "Core & lower back · lift chest and legs a few cm, 2 s hold · 45 sec rest"
            },
            {
              "name": "Plank",
              "sets": 2,
              "reps": "60 s",
              "notes": "Core & lower back · squeeze glutes, push the floor away · 45 sec rest"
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
          "title": "Lower A · Glute Strength &amp; Projection",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Barbell Hip Thrust",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · Pause 1–2 s at lockout, ribs down · 150 sec rest"
            },
            {
              "name": "Romanian Deadlifts",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · Soft knees, hips back, bar close · 120 sec rest"
            },
            {
              "name": "Bulgarian Split Squats",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · Lean slightly forward for glute bias · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Seated Hip Abduction",
              "sets": 2,
              "reps": "15–25",
              "notes": "Reset · ~60% of your usual weight · Machine or band · lean forward slightly · 60 sec rest"
            },
            {
              "name": "Dead Bug",
              "sets": 1,
              "reps": "8",
              "notes": "Core & lower back · lower back stays pressed down · each side · 45 sec rest",
              "perSide": true
            },
            {
              "name": "Side Plank",
              "sets": 1,
              "reps": "25 s",
              "notes": "Core & lower back · straight line ear to ankle · each side · 45 sec rest",
              "perSide": true
            }
          ]
        },
        {
          "day": 2,
          "title": "Upper A · Back, Chest, Shoulders &amp; Arms",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "5 min rower · band pull-aparts ×15, arm circles, one light set of the first exercise"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Chest up, elbows to ribs · 120 sec rest"
            },
            {
              "name": "Incline Dumbbell Press",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · 30° bench, 2 s down · 120 sec rest"
            },
            {
              "name": "Single-Arm Dumbbell Rows",
              "sets": 2,
              "reps": "8–12",
              "notes": "Reset · ~60% of your usual weight · Hand on bench, back flat · each arm · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Dumbbell Lateral Raises",
              "sets": 2,
              "reps": "12–20",
              "notes": "Reset · ~60% of your usual weight · Lead with the elbows · 60 sec rest"
            },
            {
              "name": "Rope Tricep Pushdowns",
              "sets": 2,
              "reps": "10–15",
              "notes": "Reset · ~60% of your usual weight · Elbows pinned · 60 sec rest"
            },
            {
              "name": "Dumbbell Curls",
              "sets": 2,
              "reps": "10–15",
              "notes": "Reset · ~60% of your usual weight · No swinging · 60 sec rest"
            },
            {
              "name": "Cable Crunch",
              "sets": 1,
              "reps": "10–15",
              "notes": "Core & lower back · round the spine, hips stay still · 60 sec rest"
            },
            {
              "name": "Bird Dog",
              "sets": 1,
              "reps": "8",
              "notes": "Core & lower back · reach long, hips level, 2 s hold · each side · 45 sec rest",
              "perSide": true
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
          "title": "Lower B · Hamstrings &amp; Lower Glutes",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "8 min",
              "notes": "5 min bike or incline walk · glute bridges ×12, band walks ×10 each way, bodyweight good mornings ×10"
            },
            {
              "name": "Seated Leg Curl",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · 3 s on the way back up · 90 sec rest"
            },
            {
              "name": "45° Hyperextensions",
              "sets": 2,
              "reps": "10–15",
              "notes": "Reset · ~60% of your usual weight · Hamstring-biased: slight knee bend, hinge at the hips, finish in line — don't arch · 90 sec rest"
            },
            {
              "name": "Dumbbell Lunges",
              "sets": 2,
              "reps": "8–10",
              "notes": "Reset · ~60% of your usual weight · Step BACK with a long stride, torso slightly forward · each leg · 90 sec rest",
              "perSide": true
            },
            {
              "name": "Cable Kickbacks",
              "sets": 2,
              "reps": "12–15",
              "notes": "Reset · ~60% of your usual weight · Squeeze 1 s at the top · each leg · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Suitcase Deadlift",
              "sets": 1,
              "reps": "8",
              "notes": "Core & lower back · one dumbbell, stay tall, don't lean · each side · 60 sec rest",
              "perSide": true
            },
            {
              "name": "Hollow Hold",
              "sets": 1,
              "reps": "20 s",
              "notes": "Core & lower back · lower back on the floor, bend the knees to make it easier · 45 sec rest"
            }
          ]
        },
        {
          "day": 5,
          "title": "Upper B · Shoulders, Back, Chest &amp; Core",
          "type": "strength",
          "exercises": [
            {
              "name": "Dynamic Warm-Up",
              "sets": 1,
              "reps": "6 min",
              "notes": "5 min rower · band pull-aparts ×15, arm circles, one light set of the first exercise"
            },
            {
              "name": "Seated Cable Row",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Pause at the ribs · 120 sec rest"
            },
            {
              "name": "Chest Press Machine",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Full range, 2 s down · 120 sec rest"
            },
            {
              "name": "Lat Pulldown",
              "sets": 2,
              "reps": "10–12",
              "notes": "Reset · ~60% of your usual weight · Neutral grip · 90 sec rest"
            },
            {
              "name": "Dumbbell Shoulder Press",
              "sets": 2,
              "reps": "8–12",
              "notes": "Reset · ~60% of your usual weight · Seated, ribs down · 90 sec rest"
            },
            {
              "name": "Cable Face Pulls",
              "sets": 2,
              "reps": "12–20",
              "notes": "Reset · ~60% of your usual weight · Rear delts: pull to the eyes, thumbs back · 60 sec rest"
            },
            {
              "name": "Overhead Tricep Extension",
              "sets": 2,
              "reps": "10–15",
              "notes": "Reset · ~60% of your usual weight · Cable or dumbbell · 60 sec rest"
            },
            {
              "name": "Barbell Curls",
              "sets": 2,
              "reps": "10–15",
              "notes": "Reset · ~60% of your usual weight · Strict · 60 sec rest"
            },
            {
              "name": "Ab Wheel Rollouts",
              "sets": 1,
              "reps": "6–8",
              "notes": "Core & lower back · kneeling, only as far as your lower back stays neutral · 60 sec rest"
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
