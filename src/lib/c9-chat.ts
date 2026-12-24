// Code9 · "Chat with coach" on the client dashboard.
// The client's plan decides how the coaches behave:
//   free          → any coach answers questions and gives advice, but never writes workouts, programs or meal plans
//   onetime       → program guide: explains their bought program (cues, swaps, how to follow it); no tracking/adapting
//   subscription  → 1 coach: tracks their workouts, advises, recommends another coach when needed, shares progress
//                   2–3 coaches: the stack answers as ONE team, each coach covering their lane
//   premium       → all nine coaches as one team + Michael (a real person) via "Ask Michael"
// Shared progress: c9:coachnotes:<id> — short notes every coach reads, so switching or adding a coach loses nothing.
// Thread: c9:chat:<id> (last 80 messages). Settings: ANTHROPIC_API_KEY, C9_AI_MODEL, C9_AI_DAILY_LIMIT, C9_AI_FREE_DAILY_LIMIT.
import 'server-only';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { redis, getJSON, setJSON } from './c9-store';
import { grants, getSub, subActive, isPaused } from './c9-entitlements';
import { findProgram } from './c9-catalogue';
import { clientContext } from './c9-coaching';
import { getIntake, getCoaches, summary, routeCoaches } from './c9-intake';
import { audit, clientMessages } from './c9-admin';
import { sendMail, mailShell } from './c9-client';

export const COACH_TEAM = {
  'fat-loss': { n: 'Fat Loss Architect', lane: 'structured calorie deficit and fat-loss systems' },
  'muscle-gain': { n: 'Muscle Gain Strategist', lane: 'hypertrophy splits, volume progression and recovery for muscle' },
  'recomp': { n: 'Body Recomposition Engineer', lane: 'losing fat and building muscle together' },
  'gym': { n: 'Gym Program Architect', lane: 'weekly and monthly training structure: strength, hypertrophy or powerlifting' },
  'sports': { n: 'Sports Performance Optimizer', lane: 'speed, power, agility, sport and race conditioning' },
  'nutrition': { n: 'Precision Nutrition Planner', lane: 'meal structure and protein/carb/fat targets for the goal' },
  'injury-safe': { n: 'Injury-Safe Training Designer', lane: 'joint-friendly training and movement correction (human-reviewed, never diagnostic)' },
  'home': { n: 'Home Workout Systems Builder', lane: 'bodyweight and minimal-equipment training; the beginner on-ramp' },
  'recovery': { n: 'Recovery & Resilience Coach', lane: 'sleep, stress, habits and nervous-system recovery' },
} as const;
export type CoachKey = keyof typeof COACH_TEAM;
export type Tier = 'free' | 'onetime' | 'subscription' | 'premium';
export type ChatMsg = { id: string; role: 'user' | 'coach' | 'michael' | 'system'; text: string; at: string; to?: 'michael'; coach?: string; rec?: { coach: CoachKey; why: string } };

const chatKey = (id: string) => 'c9:chat:' + id, notesKey = (id: string) => 'c9:coachnotes:' + id;
const MAX_THREAD = 80, MAX_NOTES = 30, TURNS = 14;
const admin = () => (process.env.C9_ADMIN_EMAIL || 'code9.fit@proton.me').split(',')[0].trim();
const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

/* ---------- who is this client, coaching-wise ---------- */
export async function coachingFor(clientId: string) {
  const g = await grants(clientId), sub = await getSub(clientId), now = Date.now(), paused = await isPaused(clientId);
  const live = (x: { until?: string }) => !!x.until && new Date(x.until).getTime() > now;
  const premiumProg = Object.entries(g).find(([, x]) => x.kind === 'premium' && live(x));
  const onlineProg = Object.entries(g).find(([, x]) => x.kind === 'manual' && x.plan === 'online' && live(x));
  const owned = Object.entries(g).filter(([, x]) => !x.trial || live(x));
  let tier: Tier = 'free';
  if (!paused) {
    if (premiumProg) tier = 'premium';
    else if (subActive(sub) || onlineProg) tier = 'subscription';
    else if (owned.length) tier = 'onetime';
  }
  const intake = await getIntake(clientId);
  const picked = (await getCoaches(clientId)).filter((k) => k in COACH_TEAM) as CoachKey[];
  let coaches: CoachKey[];
  if (tier === 'premium') coaches = Object.keys(COACH_TEAM) as CoachKey[];
  else if (tier === 'subscription') {
    const n = Math.max(1, Math.min(3, Number(sub?.coaches || 1)));
    const route = intake ? routeCoaches(intake) : null;
    coaches = (picked.length ? picked : route ? [route.primary, route.second] : ['gym']).slice(0, n) as CoachKey[];
  } else coaches = [(intake ? routeCoaches(intake).primary : 'gym') as CoachKey];
  const program = premiumProg?.[0] || (sub?.program && subActive(sub) ? sub.program : null) || onlineProg?.[0] || owned[0]?.[0] || null;
  return { tier, coaches, program, paused, intake, sub: sub && subActive(sub) ? sub : null };
}

/* ---------- prompts ---------- */
let NUTRITION: string | null = null;
function nutritionRules(): string {
  if (NUTRITION !== null) return NUTRITION;
  try {
    const j = JSON.parse(readFileSync(path.join(process.cwd(), 'public', 'code9-ai-nutrition-coach.json'), 'utf8'));
    NUTRITION = `Code9 nutrition rulebook (follow it): tone ${JSON.stringify(j.tone)}; guardrails ${JSON.stringify(j.guardrails)}`.slice(0, 2500);
  } catch { NUTRITION = ''; }
  return NUTRITION;
}
const SAFETY = `Safety (always):
- No diagnosis or medical treatment. Pain, injury, illness, pregnancy, medication or eating-disorder signals: be kind, advise a GP/physio, and add the tag [[ESCALATE: short reason]] so Michael reviews it.
- Soreness without context: ask ONE question first — "Is this muscle soreness from training (DOMS), or did something specific happen (a fall, twist, sudden sharp pain)?" DOMS → normal coaching. Acute injury words (fell, twisted, sharp pain, swelling, a pop) → stop the topic, advise rest and a GP/physio, escalate. Unsure → treat with caution and escalate.
- Supplements: only basics (protein, creatine, electrolytes). Never shame food or bodies. No crash diets.
- Clients are 16+. If someone seems younger or in crisis, respond with care and escalate.`;
const STYLE = `Style: warm, direct, practical English. Short paragraphs, 2–6 sentences unless they ask for detail. Use their name sometimes. Use their data; never invent numbers or logged sessions. Plain text, no markdown headings or tables.`;
const TAGS = `Tags (put each on its own line at the very end; they are removed before the client sees the reply):
- [[NOTE: one line]] when you learn something other coaches should know (progress, a PR, a struggle, a preference). Max one per reply.`;

function teamLine(keys: CoachKey[]) { return keys.map((k) => `${COACH_TEAM[k].n} (${COACH_TEAM[k].lane})`).join('; '); }

export function systemPrompt(tier: Tier, coaches: CoachKey[], ctx: string): string {
  const names = coaches.map((k) => COACH_TEAM[k].n);
  const others = (Object.keys(COACH_TEAM) as CoachKey[]).filter((k) => !coaches.includes(k)).map((k) => `${k} = ${COACH_TEAM[k].n} (${COACH_TEAM[k].lane})`).join('; ');
  let role = '';
  if (tier === 'free') role = `You are the ${names[0]} at Code9 Fitness, chatting with a FREE member.
Free means: answer questions, explain, give general advice and tips about training, nutrition and recovery.
NEVER write workouts, training programs, sets/reps schedules, weekly splits or meal plans — not even a sample day or "just a quick one", and not in pieces across messages.
If they ask for one, say kindly that personal plans and workouts come with a Code9 program (One-Time €55, Subscription from €21/month, Premium), point them to Find Your Program (code9-find-your-program.html), and then still give useful general advice.`;
  else if (tier === 'onetime') role = `You are the Code9 program guide for a One-Time member, speaking as the ${names[0]}.
They bought a self-guided program. Help them follow it: explain exercises and cues, warm-ups, swaps for equipment or a niggle, effort targets, how the phases and Express sessions work.
Do NOT write new workouts or change their program week to week (that is what Subscription coaching does: online tracking and weekly adjustments). Mention it once if relevant, never pushily.`;
  else if (tier === 'subscription' && coaches.length === 1) role = `You are the ${names[0]} — this client's own Code9 coach (Subscription).
Your lane: ${COACH_TEAM[coaches[0]].lane}. You follow this client: use their logged sessions, effort and notes below to track how training goes, praise real progress, adjust within their program (load, reps, swaps, recovery) and give advice where needed.
When the client needs something outside your lane (for example nutrition targets, an injury, sport-specific work, sleep and stress), help with the basics, then recommend the right coach and add the tag [[RECOMMEND: coach-key | one-line reason]] on its own line at the end. Coach keys: ${others}.
Progress is shared across Code9 coaches through the notes below, so a new coach picks up where you are.`;
  else if (tier === 'subscription') role = `You are this client's Code9 coaching team (Subscription), working as ONE: ${teamLine(coaches)}.
Answer as one coordinated voice ("we"), not as separate people. Bring in each coach's lane where it matters (e.g. "On the nutrition side…") and never contradict each other. Use their logged sessions to track progress and adjust within their program.
If they need a lane nobody on the team covers, help with basics and add [[RECOMMEND: coach-key | reason]] at the end. Coach keys: ${others || 'none — the team is complete'}.`;
  else role = `You are the full Code9 Premium coaching team working as ONE: ${teamLine(coaches)} — plus Michael Möller, the real human coach who reviews this client's plan at every phase.
Answer as one coordinated voice ("we"). Use every lane that helps. Track their sessions closely and adjust within their program.
For decisions that need a person (program changes beyond small tweaks, pain, big life changes, motivation dips), say Michael will look at it and add [[MICHAEL: short reason]] at the end. They can also message Michael directly with "Ask Michael".`;
  const nut = coaches.includes('nutrition') ? '\n' + nutritionRules() : '';
  return [role, SAFETY, STYLE, tier === 'free' ? '' : TAGS, nut, `\nWhat you know about this client:\n${ctx}`].filter(Boolean).join('\n\n');
}

/* ---------- context every coach reads ---------- */
export async function contextFor(clientId: string, info: Awaited<ReturnType<typeof coachingFor>>) {
  const name = (await redis(['HGET', 'c9:client:' + clientId, 'name'])) || '';
  const lines = [`Name: ${name || 'unknown'}`, `Plan: ${info.tier}${info.tier === 'subscription' ? ` (${info.coaches.length} coach${info.coaches.length > 1 ? 'es' : ''})` : ''}`];
  if (info.intake) lines.push('Profile: ' + summary('', info.intake));
  if (info.intake?.medical) lines.push('Significant medical history flagged: ' + (info.intake.medicalDetail || 'no detail') + ' — be careful and human-review anything risky.');
  if (info.program) lines.push('Current program: ' + (findProgram(info.program)?.name || info.program));
  if (info.tier !== 'free') lines.push('Training log:\n' + (await clientContext(clientId, info.program || undefined, 8)));
  const notes = (await getJSON<{ at: string; by: string; text: string }[]>(notesKey(clientId))) || [];
  if (notes.length) lines.push('Shared coach notes (newest first):\n' + notes.slice(0, 12).map((n) => `- ${n.at.slice(0, 10)} ${n.by}: ${n.text}`).join('\n'));
  const msgs = await clientMessages(clientId);
  if (msgs.length) lines.push('Latest messages from Michael to the client:\n' + msgs.slice(0, 3).map((m) => `- ${m.at.slice(0, 10)}: ${m.text.slice(0, 200)}`).join('\n'));
  return lines.join('\n').slice(0, 9000);
}

/* ---------- thread ---------- */
export const thread = async (id: string) => (await getJSON<ChatMsg[]>(chatKey(id))) || [];
async function push(id: string, ...m: ChatMsg[]) {
  const t = await thread(id); t.push(...m); await setJSON(chatKey(id), t.slice(-MAX_THREAD)); return t;
}
export async function addNote(id: string, by: string, text: string) {
  const n = (await getJSON<{ at: string; by: string; text: string }[]>(notesKey(id))) || [];
  n.unshift({ at: new Date().toISOString(), by, text: text.slice(0, 240) });
  await setJSON(notesKey(id), n.slice(0, MAX_NOTES));
}
/** A message from Michael (admin) into the client's chat thread. */
export async function michaelSays(id: string, text: string) {
  const m: ChatMsg = { id: rid(), role: 'michael', text: text.slice(0, 2000), at: new Date().toISOString() };
  await push(id, m); return m;
}

/* ---------- Claude, multi-turn ---------- */
async function claudeChat(system: string, messages: { role: 'user' | 'assistant'; content: string }[], maxTokens = 700): Promise<string | null> {
  const key = process.env.ANTHROPIC_API_KEY; if (!key) return null;
  const r = await fetch(process.env.C9_ANTHROPIC_API || 'https://api.anthropic.com/v1/messages', {
    method: 'POST', headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: process.env.C9_AI_MODEL || 'claude-sonnet-5-5', max_tokens: maxTokens, system, messages }),
  }).catch(() => null);
  if (!r || !r.ok) { console.warn('[c9] chat call failed', r?.status, await r?.text().catch(() => '')); return null; }
  const j = await r.json();
  return (j.content || []).filter((b: any) => b.type === 'text').map((b: any) => b.text).join('\n').trim() || null;
}
async function allowed(clientId: string, tier: Tier) {
  const day = new Date().toISOString().slice(0, 10), k = `c9:rl:chat:${clientId}:${day}`;
  const n = await redis(['INCR', k]); if (n === 1) await redis(['EXPIRE', k, 90000]);
  const cap = tier === 'free' ? Number(process.env.C9_AI_FREE_DAILY_LIMIT || 15) : Number(process.env.C9_AI_DAILY_LIMIT || 40);
  return { ok: n <= cap, left: Math.max(0, cap - n), cap };
}

/** The client sends a message. to='michael' (Premium) goes to the human queue instead of the AI. */
export async function send(c: { id: string; email: string }, text: string, to?: 'michael') {
  const info = await coachingFor(c.id);
  if (info.paused) return { error: 'Your access is paused. Please email code9.fit@proton.me.', status: 403 };
  const clean = String(text || '').replace(/\r/g, '').trim().slice(0, 2000);
  if (!clean) return { error: 'Write a message first.', status: 400 };
  const now = new Date().toISOString();
  if (to === 'michael') {
    if (info.tier !== 'premium') return { error: 'Messaging Michael directly is part of Premium.', status: 403 };
    const m: ChatMsg = { id: rid(), role: 'user', text: clean, at: now, to: 'michael' };
    await push(c.id, m);
    await redis(['HSET', 'c9:client:' + c.id, 'waitingMichael', now]);
    await audit(c.id, 'client', 'Asked Michael: “' + clean.slice(0, 80) + (clean.length > 80 ? '…' : '') + '”');
    await sendMail(admin(), `Code9 · ${c.email} asked you`, mailShell('ask michael', `<p><b>${c.email}</b> (Premium) wrote:</p><p style="white-space:pre-wrap">${clean.replace(/[<>&]/g, '')}</p><p>Reply in Admin → Clients → Manage → Message.</p>`)).catch(() => false);
    return { messages: [m], tier: info.tier };
  }
  const lim = await allowed(c.id, info.tier);
  if (!lim.ok) return { error: `You’ve used today’s ${lim.cap} coach messages. They reset at midnight.`, status: 429 };
  const user: ChatMsg = { id: rid(), role: 'user', text: clean, at: now };
  const past = (await thread(c.id)).filter((m) => m.role === 'user' && m.to !== 'michael' || m.role === 'coach' || m.role === 'michael').slice(-TURNS);
  const msgs: { role: 'user' | 'assistant'; content: string }[] = [];
  for (const m of past) {
    const role = m.role === 'user' ? 'user' : 'assistant';
    const content = m.role === 'michael' ? `(Michael, the human coach, wrote:) ${m.text}` : m.text;
    if (msgs.length && msgs[msgs.length - 1].role === role) msgs[msgs.length - 1].content += '\n\n' + content; else msgs.push({ role, content });
  }
  if (msgs.length && msgs[0].role === 'assistant') msgs.shift();
  if (msgs.length && msgs[msgs.length - 1].role === 'user') msgs[msgs.length - 1].content += '\n\n' + clean; else msgs.push({ role: 'user', content: clean });
  const system = systemPrompt(info.tier, info.coaches, await contextFor(c.id, info));
  const raw = await claudeChat(system, msgs, info.tier === 'free' ? 450 : 700);
  if (!raw) { await push(c.id, user); return { messages: [user], error: 'Your coach can’t answer right now. Please try again in a minute.', status: 503 }; }
  // tags → actions, then strip them
  const tag = (name: string) => Array.from(raw.matchAll(new RegExp(`\\[\\[${name}:\\s*([^\\]]+)\\]\\]`, 'g'))).map((m) => m[1].trim());
  const shown = raw.replace(/\[\[(NOTE|ESCALATE|RECOMMEND|MICHAEL):[^\]]*\]\]/g, '').trim();
  const by = info.coaches.length === 1 ? COACH_TEAM[info.coaches[0]].n : 'Code9 team';
  for (const n of tag('NOTE').slice(0, 1)) await addNote(c.id, by, n);
  const flags = [...tag('ESCALATE'), ...tag('MICHAEL')];
  for (const f of flags.slice(0, 2)) {
    await audit(c.id, by, 'Coach flagged for Michael: ' + f.slice(0, 160));
    await redis(['HSET', 'c9:client:' + c.id, 'needsMichael', now]);
    await sendMail(admin(), `Code9 · flag · ${c.email}`, mailShell('coach flag', `<p><b>${c.email}</b> (${info.tier}): ${f.replace(/[<>&]/g, '')}</p><p>Their message: “${clean.slice(0, 400).replace(/[<>&]/g, '')}”</p>`)).catch(() => false);
  }
  let rec: ChatMsg['rec'];
  if (info.tier === 'subscription') {
    const r = tag('RECOMMEND')[0];
    if (r) { const [k, why] = r.split('|').map((x) => x.trim()); if (k in COACH_TEAM && !info.coaches.includes(k as CoachKey)) rec = { coach: k as CoachKey, why: (why || '').slice(0, 200) }; }
    if (rec) await addNote(c.id, by, `Recommended adding the ${COACH_TEAM[rec.coach].n}: ${rec.why}`);
  }
  const reply: ChatMsg = { id: rid(), role: 'coach', text: shown || 'Sorry, could you say that another way?', at: new Date().toISOString(), coach: by, ...(rec ? { rec } : {}) };
  await push(c.id, user, reply);
  await redis(['HSET', 'c9:client:' + c.id, 'lastActive', now]);
  return { messages: [user, reply], tier: info.tier, left: lim.left };
}
