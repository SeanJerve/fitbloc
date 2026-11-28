import * as React from 'react';
import { ArrowRight, ExternalLink, Printer } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { TiltCard3D } from '@/components/fitbloc/TiltCard3D';
import { FITBLOC_CONTACT, PROPOSAL_TIERS, type ProposalTier } from '@/data/fitblocData';
import { buildSeanConfirmMessengerUrl, cn } from '@/lib/utils';

interface ProposalViewProps {
  onSwitchView: (view: 'flagship' | 'proposal' | 'portal' | 'admin') => void;
}

const AUDIT_FINDINGS = [
  {
    index: '01',
    title: 'Zero Dedicated Website Today',
    detail:
      'Prospects searching "gym in Daraga Albay" or "aircon gym near Legazpi" only hit Facebook feeds instead of an owned, search-indexed flagship site.',
    fix: 'Bespoke React flagship site with ExerciseGym JSON-LD schema and /llms.txt AI search manifest.',
  },
  {
    index: '02',
    title: 'Manual DM Back-and-Forth',
    detail:
      'Staff repeatedly answer identical messages on hours, location, and assessment steps before a prospect ever walks up to 2/F Doña Maria Building.',
    fix: 'Live Asia/Manila open status, 28-second chaptered floor tour, and a 15-second pre-filled Messenger funnel.',
  },
  {
    index: '03',
    title: 'Untapped Walk-In & GCash Velocity',
    detail:
      'Without a digital pass & GCash/Maya reference check-in flow, transient lifters and students face friction during 5 PM–8 PM rush hours.',
    fix: 'Connected Member Pass Portal + Staff Turnstile Console with RA 10173 PII masking at ₱0/month hosting.',
  },
];

const DELIVERY_SPRINTS = [
  {
    phase: 'Sprint 01 · Days 1–3',
    title: 'Flagship Launch & Local SEO',
    items: [
      'Publish the Fitbloc obsidian flagship website on your custom domain (fitblocgym.ph or .com)',
      'Connect live Messenger pre-filled booking receipt & monochrome Google Maps embed',
      'Deploy ExerciseGym Schema.org JSON-LD, sitemap.xml & /llms.txt for Google & AI search citation',
    ],
  },
  {
    phase: 'Sprint 02 · Days 4–8',
    title: 'Member Pass & GCash Verification',
    items: [
      'Activate Tier 2 Member QR Pass Portal synced to front-desk assessment bookings',
      'Wire GCash & Maya reference receipt verification + official membership rate sheet',
      'Mobile optimization audit across iOS Safari and Android Chrome',
    ],
  },
  {
    phase: 'Sprint 03 · Days 9–14',
    title: 'Staff Operations & Handover (Tier 3)',
    items: [
      'Launch Staff Turnstile Console with live floor occupancy & RA 10173 masked logs',
      'PostgreSQL Row-Level Security setup + SHA-256 build integrity manifest',
      'On-site 1-on-1 staff walkthrough at Doña Maria Building + 30-day warranty',
    ],
  },
];

export function ProposalView({ onSwitchView }: ProposalViewProps) {
  const [selectedTier, setSelectedTier] = React.useState<ProposalTier>(PROPOSAL_TIERS[1]);
  const [monthlyPasses, setMonthlyPasses] = React.useState<number[]>([90]);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [agreementOpen, setAgreementOpen] = React.useState(false);

  const passes = monthlyPasses[0] ?? 90;
  const monthlyRevenue = passes * 150;
  const annualRevenue = monthlyRevenue * 12;
  const breakEvenMonths = (selectedTier.pricePhp / Math.max(1, monthlyRevenue)).toFixed(1);

  const handleSelectTier = (tier: ProposalTier) => {
    setSelectedTier(tier);
    toast.success(`Selected Tier ${tier.id}`, {
      description: `${tier.name} — ₱${tier.pricePhp.toLocaleString('en-PH')} (${tier.timeline})`,
    });
  };

  return (
    <div className="bg-white text-[#0A0A0B] pt-28 pb-20">
      {/* 1. EDITORIAL EXECUTIVE COVER */}
      <section className="pb-16 md:pb-20 border-b border-zinc-200 bg-architectural-grid">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
            Formal Web Architecture &amp; Conversion Proposal · Daraga, Albay
          </p>

          <h1 className="mt-5 max-w-[17ch] font-display text-4xl sm:text-6xl lg:text-[72px] font-bold leading-[0.98] tracking-[-0.04em] text-[#0A0A0B]">
            Turning Fitbloc Gym into{' '}
            <span className="text-zinc-400">Albay’s premier digital club.</span>
          </h1>

          <p className="mt-5 max-w-[60ch] text-base sm:text-lg text-zinc-600 leading-relaxed">
            Fitbloc already holds a 5.0-star rating across 33 verified Google Maps reviews, full air-conditioning, and Face ID entry at Doña Maria Building. This proposal pairs that physical standard with a custom GSAP-animated flagship website, 1-tap Messenger conversion, and optional Member Pass infrastructure at ₱0/month hosting on Vercel.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button variant="ink" size="lg" onClick={() => setConfirmOpen(true)}>
              Approve Tier {selectedTier.id} (₱{selectedTier.pricePhp.toLocaleString('en-PH')})
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button variant="outline" size="lg" onClick={() => setAgreementOpen(true)}>
              Executive Agreement (Print / PDF)
            </Button>

            <Button variant="ghost" size="lg" onClick={() => onSwitchView('flagship')}>
              Inspect Live Website
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-zinc-200 bg-white">
            {[
              { label: 'Prepared For', value: 'Fitbloc Gym Daraga', sub: '2/F Doña Maria Bldg., Tagas' },
              { label: 'Prepared By', value: 'Sean Jerve Rebancos', sub: 'Full-Stack Systems Architect · Saentax' },
              { label: 'Recurring Hosting', value: '₱0 / month', sub: 'Zero-cost edge deployment' },
              { label: 'Build Delivery', value: '3 – 14 Days', sub: 'Live interactive preview built today' },
            ].map((meta, idx) => (
              <div
                key={meta.label}
                className={cn(
                  'p-5 sm:p-6',
                  idx > 0 ? 'border-t sm:border-t-0 lg:border-l border-zinc-200' : ''
                )}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                  {meta.label}
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-[#0A0A0B]">{meta.value}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{meta.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DIGITAL PRESENCE AUDIT */}
      <section className="py-16 md:py-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
            01 / Digital Presence Audit
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0A0A0B]">
            Three conversion leaks closed on Day 1.
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {AUDIT_FINDINGS.map((item) => (
              <div
                key={item.index}
                className="flex flex-col justify-between rounded-[24px] border border-zinc-200 bg-[#FAFAFB] p-7"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-zinc-400">{item.index}</span>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#0A0A0B]">{item.title}</h3>
                  <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">{item.detail}</p>
                </div>
                <div className="mt-6 border-t border-zinc-200 pt-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0A0A0B]">
                    Engineered Fix
                  </p>
                  <p className="mt-1 text-sm text-zinc-700 leading-relaxed">{item.fix}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MONOCHROME 3D ELEVATED 3-TIER INVESTMENT SLAB */}
      <section id="pricing" className="py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="rounded-[34px] bg-[#0A0A0B] bg-architectural-grid-dark p-6 sm:p-10 lg:p-12 text-white">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                  02 / Investment Packages (PHP)
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white">
                  Transparent scope. Zero retainers.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-zinc-400 leading-relaxed">
                Select any package below to update the break-even ROI projection and kickoff agreement.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {PROPOSAL_TIERS.map((tier) => {
                const isSelected = selectedTier.id === tier.id;
                const isFeatured = Boolean(tier.recommended);

                return (
                  <TiltCard3D
                    key={tier.id}
                    maxTilt={5}
                    glareOpacity={isFeatured ? 0.1 : 0.14}
                    className={cn('group h-full rounded-[26px]', isFeatured ? 'lg:-translate-y-2' : '')}
                  >
                    <div
                      onClick={() => handleSelectTier(tier)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectTier(tier);
                        }
                      }}
                      className={cn(
                        'flex h-full flex-col justify-between rounded-[26px] p-7 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white',
                        isFeatured
                          ? 'bg-white text-[#0A0A0B] shadow-[0_28px_70px_rgba(0,0,0,0.45)]'
                          : 'border border-white/15 bg-white/[0.04] text-white hover:border-white/35',
                        isSelected && !isFeatured ? 'border-white ring-1 ring-white/80' : ''
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              'inline-flex h-7 w-7 items-center justify-center rounded-full border-2',
                              isFeatured
                                ? 'border-[#0A0A0B]'
                                : isSelected
                                  ? 'border-white'
                                  : 'border-white/35'
                            )}
                          >
                            <span
                              className={cn(
                                'h-3.5 w-3.5 rounded-full transition-opacity',
                                isSelected
                                  ? isFeatured
                                    ? 'bg-[#0A0A0B] opacity-100'
                                    : 'bg-white opacity-100'
                                  : 'opacity-0'
                              )}
                            />
                          </span>
                          <span
                            className={cn(
                              'whitespace-nowrap rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]',
                              isFeatured
                                ? 'bg-[#0A0A0B] text-white'
                                : 'border border-white/20 text-zinc-300'
                            )}
                          >
                            {tier.badge}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-xl sm:text-[22px] font-bold tracking-tight leading-snug">
                          {tier.name}
                        </h3>
                        <p className={cn('mt-1.5 text-xs', isFeatured ? 'text-zinc-500' : 'text-zinc-400')}>
                          {tier.subtitle}
                        </p>

                        <div
                          className={cn(
                            'mt-6 flex items-baseline justify-between gap-2 border-y py-5',
                            isFeatured ? 'border-zinc-200' : 'border-white/15'
                          )}
                        >
                          <div className="flex items-baseline gap-1">
                            <span className="font-mono text-base font-semibold opacity-70">₱</span>
                            <span className="font-display text-4xl sm:text-[42px] font-bold tabular-nums tracking-[-0.035em] leading-none">
                              {tier.pricePhp.toLocaleString('en-PH')}
                            </span>
                          </div>
                          <span className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-wider opacity-65">
                            one-time
                          </span>
                        </div>

                        <ul className="mt-6 space-y-2.5">
                          {tier.deliverables.map((feat) => (
                            <li
                              key={feat}
                              className={cn(
                                'flex items-start gap-2.5 text-sm leading-snug',
                                isFeatured ? 'text-zinc-700' : 'text-zinc-300'
                              )}
                            >
                              <span
                                className={cn(
                                  'mt-2 h-1.5 w-1.5 rounded-full shrink-0',
                                  isFeatured ? 'bg-[#0A0A0B]' : 'bg-white'
                                )}
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 pt-2">
                        <Button
                          type="button"
                          variant={isFeatured ? 'ink' : isSelected ? 'white' : 'outlineDark'}
                          className="w-full"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectTier(tier);
                          }}
                        >
                          {isSelected ? `Selected · Tier ${tier.id}` : `Select Tier ${tier.id}`}
                        </Button>
                      </div>
                    </div>
                  </TiltCard3D>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 pt-6">
              <p className="text-xs sm:text-sm text-zinc-400">
                50% down payment upon kickoff · 50% upon verified live launch · 30-day warranty included.
              </p>
              <Button variant="white" onClick={() => setConfirmOpen(true)}>
                Proceed With Tier {selectedTier.id}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Live Prototype Links (Clean, Minimal, Zero Icon Clutter) */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between gap-4 rounded-[22px] border border-zinc-200 bg-[#FAFAFB] p-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">Tier 2 Prototype</p>
                <p className="mt-1 font-display text-base font-bold text-[#0A0A0B]">Member QR Pass Portal</p>
                <p className="text-xs text-zinc-500">Test live 3D pass sync &amp; GCash/Maya reference check.</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => onSwitchView('portal')}>
                Open Demo
              </Button>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-[22px] border border-zinc-200 bg-[#FAFAFB] p-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">Tier 3 Prototype</p>
                <p className="mt-1 font-display text-base font-bold text-[#0A0A0B]">Staff Turnstile Console</p>
                <p className="text-xs text-zinc-500">Inspect front-desk pass validator &amp; RA 10173 masked logs.</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => onSwitchView('admin')}>
                Open Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DARAGA ROI & PAYBACK CALCULATOR */}
      <section className="py-16 md:py-20 border-t border-zinc-200">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="rounded-[30px] border border-zinc-200 bg-[#FAFAFB] p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                  03 / Payback Projection
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0A0A0B]">
                  How fast Tier {selectedTier.id} pays back.
                </h2>
                <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                  Model monthly walk-in passes or conversions captured via Google Search &amp; Messenger (conservatively modeled at ₱150 average visit value).
                </p>

                <div className="mt-8">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-[#0A0A0B]">Digital Visits / Month</span>
                    <span className="rounded-full bg-[#0A0A0B] px-3.5 py-1 font-mono text-xs font-semibold tabular-nums text-white">
                      {passes} visits
                    </span>
                  </div>
                  <Slider
                    value={monthlyPasses}
                    onValueChange={setMonthlyPasses}
                    min={20}
                    max={300}
                    step={5}
                    aria-label="Estimated monthly digital walk-in passes"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[11px] text-zinc-400">
                    <span>20 / mo</span>
                    <span>150 / mo</span>
                    <span>300 / mo</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-[20px] border border-zinc-200 bg-white p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">Monthly Lift</p>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-bold tabular-nums text-[#0A0A0B]">
                    ₱{monthlyRevenue.toLocaleString('en-PH')}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">at ₱150 / visit</p>
                </div>

                <div className="rounded-[20px] border border-zinc-200 bg-white p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">12-Mo Impact</p>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-bold tabular-nums text-[#0A0A0B]">
                    ₱{annualRevenue.toLocaleString('en-PH')}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">₱0/mo hosting</p>
                </div>

                <div className="rounded-[20px] bg-[#0A0A0B] p-5 text-white">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">Break-Even</p>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-bold tabular-nums">
                    {breakEvenMonths} mo
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">for Tier {selectedTier.id}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 14-DAY DELIVERY SPRINT SCHEDULE */}
      <section className="py-16 md:py-20 border-t border-zinc-200">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                04 / Execution Roadmap
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0A0A0B]">
                Shipped in rapid sprints.
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-500">
              50% kickoff · 50% live launch · 30-day warranty
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {DELIVERY_SPRINTS.map((sprint) => (
              <div
                key={sprint.phase}
                className="rounded-[24px] border border-zinc-200 bg-white p-7"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                  {sprint.phase}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0A0A0B]">{sprint.title}</h3>
                <ul className="mt-5 space-y-3">
                  {sprint.items.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm text-zinc-600 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0A0A0B] shrink-0" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 rounded-[26px] border border-zinc-200 bg-[#FAFAFB] p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                Ready To Launch
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0B]">
                Approve Tier {selectedTier.id} — {selectedTier.name}
              </h3>
              <p className="mt-1 text-sm text-zinc-600">
                ₱{selectedTier.pricePhp.toLocaleString('en-PH')} one-time · Timeline: {selectedTier.timeline}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="ink" size="lg" onClick={() => setConfirmOpen(true)}>
                Confirm Kickoff
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => setAgreementOpen(true)}>
                <Printer className="h-4 w-4" />
                Print Agreement
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Kickoff Confirmation Dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            Sprint 1 Kickoff Confirmation
          </p>
          <DialogTitle className="mt-2 font-display">
            Tier {selectedTier.id}: {selectedTier.name}
          </DialogTitle>
          <DialogDescription className="mt-1.5">
            Investment: ₱{selectedTier.pricePhp.toLocaleString('en-PH')} ({selectedTier.subtitle}). Clicking below opens a pre-filled Messenger thread with Sean Jerve Rebancos to lock in your domain and Sprint 1 kickoff.
          </DialogDescription>

          <div className="mt-5 rounded-2xl border border-zinc-200 bg-[#FAFAFB] p-5 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-500">Client</span>
              <span className="font-semibold text-[#0A0A0B]">{FITBLOC_CONTACT.brand} (Daraga, Albay)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">50% Kickoff Milestone</span>
              <span className="font-mono font-semibold tabular-nums text-[#0A0A0B]">
                ₱{(selectedTier.pricePhp / 2).toLocaleString('en-PH')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">50% Upon Live Launch</span>
              <span className="font-mono font-semibold tabular-nums text-[#0A0A0B]">
                ₱{(selectedTier.pricePhp / 2).toLocaleString('en-PH')}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Review Tiers
            </Button>
            <Button asChild variant="ink">
              <a
                href={buildSeanConfirmMessengerUrl(selectedTier.name, selectedTier.pricePhp)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Confirm via Messenger
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Printable Executive Service Agreement Dialog */}
      <Dialog open={agreementOpen} onOpenChange={setAgreementOpen}>
        <DialogContent className="w-[min(95vw,760px)]">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            Executive Service Agreement
          </p>
          <DialogTitle className="mt-2 font-display">Fitbloc Gym Daraga × Saentax</DialogTitle>
          <DialogDescription className="mt-1">
            Print or Save as PDF directly from your browser for formal client sign-off.
          </DialogDescription>

          <div className="mt-5 space-y-4 rounded-2xl border border-zinc-200 bg-[#FAFAFB] p-6 text-sm text-zinc-700 leading-relaxed">
            <p>
              <strong className="text-[#0A0A0B]">Scope Selected:</strong> Tier {selectedTier.id} — {selectedTier.name} (₱
              {selectedTier.pricePhp.toLocaleString('en-PH')}, {selectedTier.timeline}).
            </p>
            <p>
              <strong className="text-[#0A0A0B]">Payment Terms:</strong> 50% down payment upon signing to initiate Sprint 1; 50% final balance upon verified live deployment and walkthrough at 2/F Doña Maria Bldg., Brgy. Tagas, Daraga, Albay.
            </p>
            <p>
              <strong className="text-[#0A0A0B]">Ownership &amp; Privacy:</strong> Fitbloc Gym retains 100% ownership of its domain, media, and custom source code. All guest contact fields adhere to RA 10173 (Philippine Data Privacy Act) masking standards.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-zinc-200">
              <div>
                <div className="h-10 border-b border-zinc-400" />
                <p className="mt-2 font-mono text-xs text-zinc-500">Fitbloc Gym Daraga Management</p>
              </div>
              <div>
                <div className="h-10 border-b border-zinc-400" />
                <p className="mt-2 font-mono text-xs text-zinc-500">Sean Jerve Rebancos · Systems Architect</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-3 no-print">
            <Button variant="outline" onClick={() => setAgreementOpen(false)}>
              Close
            </Button>
            <Button variant="ink" onClick={() => window.print()}>
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
