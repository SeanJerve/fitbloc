import * as React from 'react';
import { ArrowRight, ExternalLink, FileText, Printer } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { TiltCard3D } from '@/components/fitbloc/TiltCard3D';
import { FITBLOC_CONTACT, PROPOSAL_TIERS, type ProposalTier } from '@/data/fitblocData';
import { buildSeanConfirmMessengerUrl, cn } from '@/lib/utils';

interface ProposalViewProps {
  onSwitchView: (view: 'flagship' | 'proposal') => void;
}

const AUDIT_FINDINGS = [
  {
    index: '01',
    title: 'Search & AI Discovery',
    detail:
      'Prospective members searching Google or AI search tools for a commercial gym in Daraga currently do not have a dedicated, owned Fitbloc website indexed beyond social feeds.',
    fix: 'Custom flagship showcase website configured with ExerciseGym JSON-LD schema, sitemap.xml, and /llms.txt.',
  },
  {
    index: '02',
    title: 'Centralized Facility Showcase',
    detail:
      'Equipment photos, twelve included amenities, operating hours, and verified reviews live across separate social posts and map listings.',
    fix: 'Autoplaying 28-second chaptered floor walkthrough, interactive equipment gallery, amenities list, and verified 5.0★ reviews in one place.',
  },
  {
    index: '03',
    title: 'Location & Schedule Clarity',
    detail:
      'First-time visitors switch between pages to verify open hours, exact floor directions at Doña Maria Building, and direct inquiry channels.',
    fix: 'Live Asia/Manila 12-hour open status, embedded Google Map pin, first-visit FAQ, and direct 1-tap Messenger shortcut supporting Fitbloc’s responsive team.',
  },
];

const DELIVERY_PHASES = [
  {
    phase: 'Phase 01 · Days 1–2',
    title: 'Content, Copy & Domain Alignment',
    items: [
      'Confirm final copy, club photos, operating details, and any Tier 2 rate, coach, or class schedule showcase details.',
      'Connect Fitbloc’s purchased custom domain DNS records and verify SSL certificate readiness.',
      'Lock pre-launch revision checklist before the final build pass.',
    ],
  },
  {
    phase: 'Phase 02 · Days 3–5',
    title: 'Refinement & Cross-Device QA',
    items: [
      'Apply approved revisions and build Tier 2 expanded showcase sections and click analytics (if selected).',
      'Verify responsive layout, tap targets, video playback, and performance across iOS Safari, Android Chrome, and desktop.',
      'Complete client preview sign-off prior to production launch.',
    ],
  },
  {
    phase: 'Phase 03 · Days 5–7',
    title: 'Production Launch & Handover',
    items: [
      'Publish the final production build on Fitbloc’s custom domain with HTTPS security headers.',
      'Verify structured data, submit sitemap for indexing, and align Google Business Profile links (Tier 2).',
      'Transfer full source code & repository ownership; start the 3-month technical support and warranty period.',
    ],
  },
];

export function ProposalView({ onSwitchView }: ProposalViewProps) {
  const [selectedTier, setSelectedTier] = React.useState<ProposalTier>(PROPOSAL_TIERS[0]);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [agreementOpen, setAgreementOpen] = React.useState(false);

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
            Formal Website Showcase Proposal · Daraga, Albay
          </p>

          <h1 className="mt-5 max-w-[17ch] font-display text-4xl sm:text-6xl lg:text-[72px] font-bold leading-[0.98] tracking-[-0.04em] text-[#0A0A0B]">
            A dedicated flagship{' '}
            <span className="text-zinc-400">built for Fitbloc Gym.</span>
          </h1>

          <p className="mt-5 max-w-[62ch] text-base sm:text-lg text-zinc-600 leading-relaxed">
            This live site is an interactive example built using publicly available Fitbloc Gym details so management can preview what their future website can look like. Every photo, video, section, and line of wording can be customized or replaced with Fitbloc’s official assets at zero extra charge—backed by 3 months of complimentary post-launch technical support.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button variant="ink" size="lg" onClick={() => setConfirmOpen(true)}>
              Approve Tier {selectedTier.id} (₱{selectedTier.pricePhp.toLocaleString('en-PH')})
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button asChild variant="outline" size="lg">
              <a href="/proposal.html" target="_blank" rel="noopener noreferrer">
                <FileText className="h-4 w-4" />
                Formal Printable Proposal (PDF)
              </a>
            </Button>

            <Button variant="ghost" size="lg" onClick={() => onSwitchView('flagship')}>
              Back to Live Preview
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-zinc-200 bg-white">
            {[
              { label: 'Prepared For', value: 'Fitbloc Gym Daraga', sub: '2/F Doña Maria Bldg., Tagas' },
              { label: 'Prepared By', value: 'Sean Jerve Rebancos', sub: 'Web Developer & Systems Architect' },
              {
                label: 'Hosting & Domain',
                value: '₱0 (Preview)',
                sub: 'Client owns domain; ongoing hosting depends on setup',
              },
              { label: 'Delivery Window', value: '3 – 7 Days', sub: 'Interactive preview ready · 3-mo warranty' },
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
            An owned web presence built to match the floor.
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
                    Showcase Solution
                  </p>
                  <p className="mt-1 text-sm text-zinc-700 leading-relaxed">{item.fix}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MONOCHROME 2-TIER SHOWCASE INVESTMENT SLAB */}
      <section id="pricing" className="py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="rounded-[34px] bg-[#0A0A0B] bg-architectural-grid-dark p-6 sm:p-10 lg:p-12 text-white">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                  02 / Showcase Packages (PHP)
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white">
                  One-time fee. Zero retainers.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-zinc-400 leading-relaxed">
                Both tiers include 3 months (90 days) of post-launch technical support and bug-fix warranty. Fitbloc owns its domain and source code 100%.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {PROPOSAL_TIERS.map((tier) => {
                const isSelected = selectedTier.id === tier.id;
                const isFeatured = Boolean(tier.recommended);

                return (
                  <TiltCard3D
                    key={tier.id}
                    maxTilt={4}
                    glareOpacity={isFeatured ? 0.1 : 0.14}
                    className="group h-full rounded-[26px]"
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
                        'flex h-full flex-col justify-between rounded-[26px] p-7 sm:p-8 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white',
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

                        <h3 className="mt-5 font-display text-2xl font-bold tracking-tight leading-snug">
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
                            <span className="font-display text-4xl sm:text-[44px] font-bold tabular-nums tracking-[-0.035em] leading-none">
                              {tier.pricePhp.toLocaleString('en-PH')}
                            </span>
                          </div>
                          <span className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-wider opacity-65">
                            one-time · {tier.timeline}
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
                50% down payment upon approval · 50% upon live launch · 3-month technical support &amp; warranty included.
              </p>
              <Button variant="white" onClick={() => setConfirmOpen(true)}>
                Proceed With Tier {selectedTier.id}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3 TO 7 DAY DELIVERY SCHEDULE */}
      <section className="py-16 md:py-20 border-t border-zinc-200">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                03 / Delivery Schedule
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0A0A0B]">
                Live in 3 to 7 days.
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-500">
              50% kickoff · 50% live launch · 3-month support &amp; warranty
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {DELIVERY_PHASES.map((phase) => (
              <div
                key={phase.phase}
                className="rounded-[24px] border border-zinc-200 bg-white p-7"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                  {phase.phase}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0A0A0B]">{phase.title}</h3>
                <ul className="mt-5 space-y-3">
                  {phase.items.map((line) => (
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
                ₱{selectedTier.pricePhp.toLocaleString('en-PH')} one-time · Timeline: {selectedTier.timeline} · 3-month support &amp; warranty
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="ink" size="lg" onClick={() => setConfirmOpen(true)}>
                Confirm Kickoff
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => setAgreementOpen(true)}>
                <Printer className="h-4 w-4" />
                Summary Agreement
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/proposal.html" target="_blank" rel="noopener noreferrer">
                  <FileText className="h-4 w-4" />
                  Full Printable PDF
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Kickoff Confirmation Dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            Phase 1 Kickoff Confirmation
          </p>
          <DialogTitle className="mt-2 font-display">
            Tier {selectedTier.id}: {selectedTier.name}
          </DialogTitle>
          <DialogDescription className="mt-1.5">
            Investment: ₱{selectedTier.pricePhp.toLocaleString('en-PH')} ({selectedTier.timeline}). Clicking below opens a pre-filled Messenger thread with Sean Jerve Rebancos to align your custom domain and Phase 1 kickoff.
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
            <div className="flex justify-between">
              <span className="text-zinc-500">Support &amp; Warranty</span>
              <span className="font-semibold text-[#0A0A0B]">3 Months (90 Days)</span>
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
            Formal Website Showcase Agreement · FITBLOC-2026-01
          </p>
          <DialogTitle className="mt-2 font-display">Fitbloc Gym Daraga — Sean Jerve Rebancos</DialogTitle>
          <DialogDescription className="mt-1">
            Summary sign-off view. For the full formal multi-section document, open /proposal.html.
          </DialogDescription>

          <div className="mt-5 space-y-3.5 rounded-2xl border border-zinc-200 bg-[#FAFAFB] p-6 text-sm text-zinc-700 leading-relaxed">
            <p>
              <strong className="text-[#0A0A0B]">Scope Selected:</strong> Tier {selectedTier.id} — {selectedTier.name} (₱
              {selectedTier.pricePhp.toLocaleString('en-PH')}, {selectedTier.timeline}). Showcase website only; excludes member portals, e-wallets, staff systems, and on-site shoots.
            </p>
            <p>
              <strong className="text-[#0A0A0B]">Payment &amp; Ownership:</strong> 50% down payment upon approval; 50% upon verified live launch. Upon final settlement, Fitbloc Gym retains 100% ownership of the source code, repository, and client-purchased custom domain.
            </p>
            <p>
              <strong className="text-[#0A0A0B]">Warranty, Free Customization &amp; Privacy (RA 10173):</strong> All pre-launch copy, layout, photo, and video swaps using Fitbloc’s own assets are included at zero extra charge, followed by 3 months (90 days) post-launch technical support and bug-fix warranty. Static showcase architecture stores zero member or payment databases.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-zinc-200">
              <div>
                <div className="h-10 border-b border-zinc-400" />
                <p className="mt-2 font-mono text-xs text-zinc-500">Fitbloc Gym Daraga Management</p>
              </div>
              <div>
                <div className="h-10 border-b border-zinc-400" />
                <p className="mt-2 font-mono text-xs text-zinc-500">Sean Jerve Rebancos · seanjerverebancos@gmail.com</p>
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
