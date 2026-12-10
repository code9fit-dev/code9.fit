// Code9 · dashboard landing page — "Access" pricing section with the current prices.
// Drop-in replacement for the old <section id="pricing"> (€0 / €44 / from €19 / from €79): same layout and classes.
// Prices come from src/lib/c9-pricing.ts, so the OG 33 → €144 switch shows here automatically.
//
// Use it (server component):  import C9PricingSection from '@/components/C9PricingSection';
//                             …  <C9PricingSection />   in place of the old <section id="pricing">…</section>
import { getPremiumPrice, TIERS } from '@/lib/c9-pricing';

const eur = (c: number) => '€' + (c % 100 ? (c / 100).toFixed(2).replace('.', ',') : String(c / 100));

export default async function C9PricingSection() {
  const p = await getPremiumPrice();
  const og = p.stage === 'founding';
  const s = TIERS.stack;
  const tiers = [
    { name: 'Free', desc: 'Movement patterns, form cues and the exercise library. No plans, no numbers, no card required.',
      price: '€0 / forever', href: '/onboarding?tier=Free', cta: 'Start free' },
    { name: 'One-Time', desc: 'A complete 9-week program, online and as a PDF to keep. Self-guided: no AI or coach.',
      price: `${eur(TIERS.oneTime.cents)} / one-time · Starters ${eur(TIERS.oneTimeStarter.cents)}`, href: '/code9-pricing.html', cta: 'Choose One-Time' },
    { name: 'Subscription', badge: 'Most chosen', primary: true,
      desc: 'We track with you. Build your coaching stack: 1, 2 or 3 Code9 coaches who adapt your plan weekly as you log, even offline at the gym.',
      price: `${eur(s[1])} · ${eur(s[2])} · ${eur(s[3])} / month (1 · 2 · 3 coaches)`, href: '/code9-pricing.html', cta: 'Choose Subscription' },
    { name: 'Premium', badge: og ? `OG 33 · ${p.spotsLeft} spots left` : undefined,
      desc: 'We track with you, every set. Everything in Subscription, all coaches working as one, plus a real coach reviewing your plan at every phase.',
      price: `${eur(p.perWeekCents)} / week* · *9 weeks, ${eur(p.cents)} in one payment` + (og && p.nextCents ? ` (then ${eur(Math.round(p.nextCents / 9))} / week)` : ''),
      href: '/code9-pricing.html', cta: og ? 'Join the OG 33' : 'Choose Premium' },
  ];
  return (
    <section id="pricing" className="border-t border-line py-[60px]">
      <div className="mx-auto w-full max-w-[720px] px-6 ">
        <div className="mb-9">
          <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-accent">Access</div>
          <h2 className="font-display text-[28px] font-semibold leading-tight ">Priced below what one session costs.</h2>
          <p className="mt-3 max-w-[500px] text-ink-dim">Every tier is built on the same Code9 programs. Higher tiers add adaptive AI and human review — the kind of oversight that normally comes with a private coach’s monthly retainer.</p>
        </div>
        <div className="flex flex-col gap-3.5">
          {tiers.map((t) => (
            <div key={t.name} className={'relative rounded border p-[22px] ' + (t.primary ? 'fill-accent border-accent' : 'fill-panel border-line')}>
              {t.badge && <span className="absolute -top-2.5 left-[22px] rounded-sm bg-accent px-2.5 py-[3px] font-mono text-[10px] font-semibold uppercase tracking-wide text-on-accent">{t.badge}</span>}
              <div className="mb-1 font-display text-base font-semibold">{t.name}</div>
              <div className="mb-3.5 text-[13px] text-ink-dim">{t.desc}</div>
              <div className="mb-4 font-mono text-[13px] text-accent">{t.price}</div>
              <a className={t.primary ? 'btn-primary' : 'btn-secondary'} href={t.href}>{t.cta}</a>
            </div>
          ))}
        </div>
        <div className="mt-10 flex items-baseline gap-2.5 border-t border-line pt-7">
          <span className="font-mono text-[15px] text-ink-dim line-through">Private coach: ~€320/mo</span>
          <span className="text-accent">→</span>
          <span className="font-mono text-[15px] font-semibold text-accent">C9F Premium: {eur(p.perWeekCents)} / week</span>
        </div>
      </div>
    </section>
  );
}
