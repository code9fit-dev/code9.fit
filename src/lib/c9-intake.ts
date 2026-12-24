// Code9 · onboarding intake, consents and coach picks — one record per client, read by the AI coaches,
// confirm-back, the account page and the admin. Spec: "Code9 Fitness — Onboarding Data Schema (v2)".
//   c9:intake:<id>   the Step 3 answers
//   c9:consent:<id>  consents per category, each with the date (Step 2, Step 8)
//   c9:coaching:<id> the coaches the client picked (Step 5, Subscription)
import 'server-only';
import { redis, getJSON, setJSON } from './c9-store';
import { sendMail, mailShell } from './c9-client';
import { audit, setProfile } from './c9-admin';

export const GOALS = ['fat', 'muscle', 'shape', 'hybrid', 'sport', 'race'] as const;
export const PLACES = ['gym', 'home', 'both'] as const;
export type Goal = (typeof GOALS)[number];
export type Place = (typeof PLACES)[number];
export type Meno = 'yes' | 'no' | 'unsaid';

export type Intake = {
  age: number; heightCm: number; weightKg: number; sex: 'female' | 'male';
  goal: Goal; exp: 1 | 2 | 3 | 4; days: 2 | 3 | 4 | 5 | 6; place: Place;
  meno: Meno | null;              // asked only when sex = female and age 40+; 'unsaid' = "Prefer not to say"
  medical: boolean; medicalDetail: string;
  updatedAt: string;
};
export type ConsentItem = { given: boolean; at: string };
export type Consent = { health?: ConsentItem; coaching?: ConsentItem; bodyscan?: ConsentItem };

export const COACHES = {
  'fat-loss': 'Fat Loss Architect',
  'muscle-gain': 'Muscle Gain Strategist',
  'recomp': 'Body Recomposition Engineer',
  'sports': 'Sports Performance Optimizer',
  'gym': 'Gym Program Architect',
  'home': 'Home Workout Systems Builder',
  'injury-safe': 'Injury-Safe Training Designer',
  'nutrition': 'Precision Nutrition Planner',
  'recovery': 'Recovery & Resilience Coach',   // reached by referral (a coach recommends it); hidden from the onboarding picker
} as const;
export type CoachId = keyof typeof COACHES;

export const MIN_AGE = 16;
const iKey = (id: string) => 'c9:intake:' + id, kKey = (id: string) => 'c9:consent:' + id, cKey = (id: string) => 'c9:coaching:' + id;
const int = (v: unknown) => Math.round(Number(v));
const clean = (s: unknown, n: number) => String(s ?? '').replace(/\r/g, '').trim().slice(0, n);

/** Checks every answer on the server. Menopause is kept only when it was asked (female, 40+). */
export function validateIntake(b: any): { intake: Intake } | { error: string; field?: string } {
  const age = int(b?.age), h = int(b?.heightCm), w = Number(b?.weightKg);
  if (!(age >= MIN_AGE)) return { error: `Code9 is for ages ${MIN_AGE} and up.`, field: 'age' };
  if (age > 100) return { error: 'Please check your age.', field: 'age' };
  if (!(h >= 120 && h <= 230)) return { error: 'Height in cm, between 120 and 230.', field: 'heightCm' };
  if (!(w >= 30 && w <= 300)) return { error: 'Weight in kg, between 30 and 300.', field: 'weightKg' };
  if (b?.sex !== 'female' && b?.sex !== 'male') return { error: 'Please choose female or male (used for the calorie formula only).', field: 'sex' };
  if (!GOALS.includes(b?.goal)) return { error: 'Please choose a goal.', field: 'goal' };
  const exp = int(b?.exp), days = int(b?.days);
  if (!(exp >= 1 && exp <= 4)) return { error: 'Please choose your experience.', field: 'exp' };
  if (!(days >= 2 && days <= 6)) return { error: 'Please choose your training days.', field: 'days' };
  if (!PLACES.includes(b?.place)) return { error: 'Please choose where you train.', field: 'place' };
  const asked = b.sex === 'female' && age >= 40;
  const meno: Meno | null = asked ? (['yes', 'no', 'unsaid'].includes(b?.meno) ? b.meno : 'unsaid') : null;
  if (typeof b?.medical !== 'boolean') return { error: 'Please answer the medical history question.', field: 'medical' };
  return { intake: { age, heightCm: h, weightKg: Math.round(w * 10) / 10, sex: b.sex, goal: b.goal, exp: exp as Intake['exp'], days: days as Intake['days'],
    place: b.place, meno, medical: b.medical, medicalDetail: b.medical ? clean(b.medicalDetail, 500) : '', updatedAt: new Date().toISOString() } };
}

export const getIntake = (id: string) => getJSON<Intake>(iKey(id));
export const getConsent = async (id: string) => (await getJSON<Consent>(kKey(id))) || {};
export const getCoaches = async (id: string) => (await getJSON<CoachId[]>(cKey(id))) || [];

/** Saves the intake. A new "yes" on significant medical history → flagged for human review (admin history + email). */
export async function saveIntake(id: string, email: string, intake: Intake, by = 'client') {
  const before = await getIntake(id);
  await setJSON(iKey(id), intake);
  if (intake.medical && !(before && before.medical)) {
    await redis(['HSET', 'c9:client:' + id, 'medical', '1']);
    await audit(id, by, 'Medical history flagged — review before coaching' + (intake.medicalDetail ? `: “${intake.medicalDetail.slice(0, 120)}”` : ''));
    const admin = process.env.C9_ADMIN_EMAIL || 'code9.fit@proton.me';
    await sendMail(admin, 'Code9 · medical flag to review', mailShell('safety review',
      `<p><b>${email.replace(/[<>&]/g, '')}</b> answered yes to significant medical history.</p><p>${intake.medicalDetail ? intake.medicalDetail.replace(/[<>&]/g, '') : 'No detail given.'}</p><p>Open Admin → Clients → Manage before their plan goes out.</p>`)).catch(() => false);
  } else if (!intake.medical && before && before.medical) {
    await redis(['HSET', 'c9:client:' + id, 'medical', '0']);
    await audit(id, by, 'Medical history changed to no');
  }
}

/** Sets consents. Withdrawing health consent deletes the intake (we may no longer use it); body-scan withdrawal deletes scan data. */
export async function setConsent(id: string, patch: Partial<Record<keyof Consent, boolean>>) {
  const k = await getConsent(id), at = new Date().toISOString();
  for (const c of ['health', 'coaching', 'bodyscan'] as const) if (typeof patch[c] === 'boolean') k[c] = { given: patch[c]!, at };
  await setJSON(kKey(id), k);
  if (patch.health === false) await redis(['DEL', iKey(id)]);
  if (patch.bodyscan === false) await redis(['DEL', 'c9:bodyscan:' + id]);
  return k;
}

export async function setCoaches(id: string, list: unknown, max: number): Promise<CoachId[] | { error: string }> {
  const ids = Array.from(new Set((Array.isArray(list) ? list : []).map(String))).filter((c): c is CoachId => c in COACHES);
  if (ids.length < 1) return { error: 'Pick at least one coach.' };
  if (ids.length > max) return { error: `Your plan includes ${max} coach${max > 1 ? 'es' : ''}.` };
  await setJSON(cKey(id), ids);
  return ids;
}

/** Coach routing (spec §Routing): the primary coach + a suggested second. */
export function routeCoaches(i: Pick<Intake, 'medical' | 'exp' | 'place' | 'goal' | 'meno'>): { primary: CoachId; second: CoachId } {
  if (i.medical) return { primary: 'injury-safe', second: i.goal === 'fat' ? 'fat-loss' : i.goal === 'muscle' ? 'muscle-gain' : 'recomp' };
  if (i.exp === 1 && i.place === 'home') return { primary: 'home', second: 'nutrition' };
  if (i.meno === 'yes') return { primary: 'recomp', second: 'nutrition' };
  switch (i.goal) {
    case 'fat': return { primary: 'fat-loss', second: 'nutrition' };
    case 'muscle': return { primary: 'muscle-gain', second: 'nutrition' };
    case 'shape': return { primary: 'recomp', second: 'nutrition' };
    case 'sport': case 'race': return { primary: 'sports', second: 'gym' };
    default: return { primary: 'gym', second: 'nutrition' };
  }
}

/** One plain line for confirm-back. */
export function summary(name: string, i: Intake) {
  const g: Record<Goal, string> = { fat: 'fat loss', muscle: 'muscle', shape: 'shape & tone', hybrid: 'hybrid fitness', sport: 'sport performance', race: 'race prep' };
  const e = ['', 'new to training', 'some experience', 'trains regularly', 'advanced'][i.exp];
  const m = i.meno === 'yes' ? ', (peri)menopause' : '';
  return `${name ? name + ': ' : ''}${i.age}, ${i.sex}, ${i.heightCm} cm, ${i.weightKg} kg${m}, ${e}, goal = ${g[i.goal]}, ${i.days} days, ${i.place === 'both' ? 'gym + home' : i.place}, ${i.medical ? 'significant medical history flagged' : 'no significant medical history'}`;
}

export const INTAKE_KEYS = (id: string) => [iKey(id), kKey(id), cKey(id), 'c9:bodyscan:' + id];
export { setProfile };
