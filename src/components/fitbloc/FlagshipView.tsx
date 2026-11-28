import * as React from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Clock3, MapPin } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { FitblocMark } from '@/components/fitbloc/FitblocMark';
import { FacebookIcon, InstagramIcon } from '@/components/fitbloc/SocialIcons';
import { SpacesGallery } from '@/components/fitbloc/SpacesGallery';
import { TourCinema } from '@/components/fitbloc/TourCinema';
import { AMENITIES, FITBLOC_CONTACT, FITBLOC_FAQS } from '@/data/fitblocData';
import { buildFitblocMessengerUrl, cn, getManilaClubStatus } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FlagshipViewProps {
  onSwitchView: (view: 'flagship' | 'proposal' | 'portal' | 'admin') => void;
  onScrollTop: () => void;
}

const HOURS_ROWS = [
  { days: 'Monday to Saturday', time: '5:00 AM - 10:00 PM', isSunday: false },
  { days: 'Sunday', time: '10:00 AM - 10:00 PM', isSunday: true },
];

const MESSENGER_INQUIRY =
  'Hi Fitbloc Gym Daraga! I would like to book a free fitness assessment and inquire about current membership rates.';

export function FlagshipView({ onSwitchView, onScrollTop }: FlagshipViewProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const heroRef = React.useRef<HTMLElement | null>(null);

  const [clubStatus, setClubStatus] = React.useState(() => getManilaClubStatus());
  const [activePerkIdx, setActivePerkIdx] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => setClubStatus(getManilaClubStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) return;

      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      heroTl
        .fromTo('.hero-bg-img', { scale: 1.08 }, { scale: 1.0, duration: 1.25, ease: 'power3.out', clearProps: 'transform' }, 0)
        .fromTo('.hero-line', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.11, clearProps: 'transform,opacity' }, 0.08)
        .fromTo('.hero-sub', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, clearProps: 'transform,opacity' }, 0.3)
        .fromTo('.hero-ctas', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, clearProps: 'transform,opacity' }, 0.42)
        .fromTo('.hero-socials', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, clearProps: 'transform,opacity' }, 0.52);

      gsap.to('.hero-bg-wrap', {
        yPercent: 18,
        scale: 1.08,
        opacity: 0.18,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.1,
        },
      });

      gsap.to('.hero-content-wrap', {
        y: -44,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.1,
        },
      });

      gsap.fromTo(
        '.perk-word',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power4.out',
          stagger: 0.03,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#amenities',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.footer-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power4.out',
          stagger: 0.09,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#visit',
            start: 'top 88%',
            once: true,
          },
        }
      );
    },
    { scope: rootRef }
  );

  const activePerk = AMENITIES[activePerkIdx] ?? AMENITIES[0];
  const messengerHref = buildFitblocMessengerUrl(MESSENGER_INQUIRY);

  return (
    <div ref={rootRef} className="bg-obsidian text-zinc-100">
      {/* 1. CENTERED HERO (Z-10 SO DESKTOP TESTIMONIES POKE UNMASKED INTO THE DARK HERO BASE) */}
      <section
        ref={heroRef}
        className="relative z-10 min-h-[82svh] lg:min-h-[100svh] flex flex-col justify-center overflow-hidden bg-obsidian pt-24 pb-8 lg:py-32"
      >
        <div className="hero-bg-wrap pointer-events-none absolute inset-0 z-0 will-change-transform">
          <img
            src="/assets/img/wide.webp"
            alt="Fitbloc Gym Daraga air-conditioned obsidian training floor"
            width={1080}
            height={1920}
            fetchPriority="high"
            className="hero-bg-img h-full w-full object-cover object-center brightness-[0.52] contrast-[1.08] will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/82 via-obsidian/44 to-obsidian" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_24%,rgba(247,247,248,0.07),transparent_70%)]" />
        </div>

        <div className="hero-content-wrap relative z-10 mx-auto flex w-full max-w-[1120px] flex-1 flex-col items-center justify-center px-5 sm:px-8 text-center will-change-transform">
          <h1 className="font-display text-[40px] sm:text-[64px] lg:text-[84px] font-semibold leading-[0.96] tracking-[-0.045em] text-chalk max-w-[16ch]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">Redefine fitness.</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block text-zinc-300">
                Redefine yourself.
              </span>
            </span>
          </h1>

          <p className="hero-sub mt-5 sm:mt-6 max-w-[34ch] sm:max-w-[48ch] text-[15px] sm:text-[17px] text-zinc-300 leading-relaxed">
            Air-conditioned commercial training in Daraga with Face ID entry, heavy racks, and twelve included amenities.
          </p>

          <div className="hero-ctas mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-[320px] sm:max-w-none sm:w-auto">
            <Button asChild variant="white" size="lg" className="w-full sm:w-auto">
              <a href={messengerHref} target="_blank" rel="noopener noreferrer">
                Book Free Assessment
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </Button>

            <Button
              variant="glass"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => document.getElementById('tour')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Floor
            </Button>
          </div>

          <div className="hero-socials mt-7 flex items-center justify-center gap-3">
            <a
              href={FITBLOC_CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fitbloc Gym Instagram"
              className="inline-flex h-12 w-12 items-center justify-center text-zinc-300 hover:text-chalk hover:scale-110 active:scale-95 transition-[color,transform] duration-150"
            >
              <InstagramIcon className="h-6 w-6 sm:h-7 sm:w-7" />
            </a>
            <a
              href={FITBLOC_CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fitbloc Gym Facebook"
              className="inline-flex h-12 w-12 items-center justify-center text-zinc-300 hover:text-chalk hover:scale-110 active:scale-95 transition-[color,transform] duration-150"
            >
              <FacebookIcon className="h-6 w-6 sm:h-7 sm:w-7" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. AUTOPLAY VIGNETTE VIDEO + FLOATING FEATURES + SLIDING (MOBILE/TABLET) / ORBITAL (DESKTOP) TESTIMONIALS */}
      <TourCinema />

      {/* 3. INCLUDED IN MEMBERSHIP (CLEAR BUFFER BELOW DESKTOP ORBITAL TESTIMONIALS, ABOVE GALLERY) */}
      <section id="amenities" className="relative z-10 pt-12 sm:pt-16 lg:pt-48 xl:pt-52 pb-20 sm:pb-24 lg:pb-28 bg-transparent">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-chalk">
            Included in every membership.
          </h2>

          <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-5 gap-y-2 sm:gap-y-3.5">
            {AMENITIES.map((perk, idx) => {
              const isActive = idx === activePerkIdx;
              return (
                <React.Fragment key={perk.title}>
                  <button
                    type="button"
                    onMouseEnter={() => setActivePerkIdx(idx)}
                    onFocus={() => setActivePerkIdx(idx)}
                    onClick={() => setActivePerkIdx(idx)}
                    className={cn(
                      'perk-word font-display text-[20px] sm:text-3xl lg:text-[40px] font-medium tracking-[-0.03em] leading-[1.2] cursor-pointer transition-colors duration-200 min-h-[44px] focus-visible:outline-2 focus-visible:outline-chalk rounded-lg px-1',
                      isActive ? 'text-chalk' : 'text-zinc-500 hover:text-zinc-200'
                    )}
                  >
                    {perk.title}
                  </button>
                  {idx < AMENITIES.length - 1 && (
                    <span className="perk-word text-zinc-700 text-lg sm:text-2xl lg:text-3xl select-none font-light" aria-hidden="true">
                      /
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="mt-8 sm:mt-10 min-h-[52px] flex items-center justify-center px-2">
            <AnimatePresence mode="wait">
              <motion.p
                key={activePerk.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="max-w-lg text-sm sm:text-base text-zinc-200 leading-relaxed"
              >
                {activePerk.desc}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-6 text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
            *Group classes follow Fitbloc’s monthly schedule. On-site shower rooms are not available, so please bring a towel and fresh shirt.
          </p>

          {/* Compact Integrated FAQ Before Gallery */}
          <div id="faq" className="mt-16 sm:mt-20 lg:mt-24 mx-auto max-w-[820px] text-left">
            <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-chalk text-center">
              Before your first visit.
            </h3>
            <div className="mt-6 border-y border-white/[0.09]">
              <Accordion type="single" collapsible defaultValue={FITBLOC_FAQS[0].id}>
                {FITBLOC_FAQS.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH MOUSE-REPELLING GALLERY (DIRECTLY ON TOP OF FOOTER) */}
      <SpacesGallery />

      {/* 5. UNIFIED OBSIDIAN LOCATION & FOOTER */}
      <footer
        id="visit"
        className="relative z-20 w-full bg-obsidian border-t border-white/[0.09] pt-16 sm:pt-20 pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-hidden"
      >
        <div className="w-full px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Giant Standalone Fitbloc Mark Owning the Whole Left Column */}
            <div className="footer-reveal lg:col-span-3 flex items-center justify-start lg:justify-center">
              <FitblocMark className="h-24 sm:h-32 lg:h-44 xl:h-48 w-auto text-chalk" />
            </div>

            {/* Center: Merged Minimal Address + Emphasized 12-Hour Schedule */}
            <div className="footer-reveal lg:col-span-5 lg:border-l lg:border-white/[0.08] lg:pl-10 flex flex-col gap-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[32px] font-semibold tracking-[-0.03em] text-chalk leading-[1.08]">
                  2/F Doña Maria Building
                </h2>
                <a
                  href={FITBLOC_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-[44px] items-center gap-2 text-sm text-zinc-400 hover:text-chalk transition-colors"
                >
                  <MapPin className="h-4 w-4 text-zinc-500 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>Brgy. Tagas, Daraga, 4501 Albay</span>
                </a>
              </div>

              <div className="border-t border-white/[0.08] pt-5 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {HOURS_ROWS.map((row) => {
                    const isToday = row.isSunday ? clubStatus.dayIndex === 0 : clubStatus.dayIndex !== 0;
                    return (
                      <div key={row.days} className="flex flex-col gap-1">
                        <span className={cn('text-xs', isToday ? 'text-zinc-300 font-medium' : 'text-zinc-500')}>
                          {row.days}
                        </span>
                        <span
                          className={cn(
                            'font-display text-xl sm:text-2xl font-semibold tabular-nums tracking-[-0.03em] leading-none whitespace-nowrap',
                            isToday ? 'text-chalk' : 'text-zinc-400'
                          )}
                        >
                          {row.time}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-zinc-300">
                    <Clock3 className="h-3.5 w-3.5 text-chalk shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <span>{clubStatus.label}</span>
                  </span>
                  <a
                    href={`mailto:${FITBLOC_CONTACT.email}`}
                    className="inline-flex min-h-[44px] items-center font-mono text-xs text-zinc-400 hover:text-chalk transition-colors"
                  >
                    {FITBLOC_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Sleek Dark Black & White Grayscale Google Map */}
            <div className="footer-reveal lg:col-span-4 relative z-0 isolate overflow-hidden rounded-[20px] border border-white/[0.1] bg-obsidian-elevated h-[230px] sm:h-[260px] lg:h-[260px]">
              <iframe
                title="Fitbloc Gym Daraga Google Maps Location"
                src={FITBLOC_CONTACT.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-monochrome relative z-0 block h-full w-full border-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/[0.08]"
              />
            </div>
          </div>

          {/* Slim Edge-to-Edge Bottom Bar */}
          <div className="mt-12 pt-5 border-t border-white/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
            <div className="flex items-center gap-3">
              <span>© {new Date().getFullYear()} Fitbloc Daraga</span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <div className="flex items-center gap-1">
                <a
                  href={FITBLOC_CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Fitbloc Gym Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-400 hover:text-chalk hover:bg-white/[0.06] transition-colors"
                >
                  <InstagramIcon className="h-[17px] w-[17px]" />
                </a>
                <a
                  href={FITBLOC_CONTACT.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Fitbloc Gym Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-400 hover:text-chalk hover:bg-white/[0.06] transition-colors"
                >
                  <FacebookIcon className="h-[17px] w-[17px]" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => onSwitchView('proposal')}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2.5 hover:text-zinc-200 cursor-pointer transition-colors"
              >
                Proposal
              </button>
              <button
                type="button"
                onClick={() => onSwitchView('portal')}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2.5 hover:text-zinc-200 cursor-pointer transition-colors"
              >
                Member Pass
              </button>
              <button
                type="button"
                onClick={() => onSwitchView('admin')}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2.5 hover:text-zinc-200 cursor-pointer transition-colors"
              >
                Staff
              </button>
              <button
                type="button"
                onClick={onScrollTop}
                aria-label="Back to top"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 hover:bg-chalk hover:text-obsidian active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer"
              >
                <ArrowUp className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
