import * as React from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TOUR_CHAPTERS, type TourChapter } from '@/data/fitblocData';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface OrbitPosition {
  desktopPos: string;
  align: 'left' | 'right' | 'center';
  floatDelay: number;
  floatRange: number;
}

const INNER_FEATURE_POSITIONS: OrbitPosition[] = [
  { desktopPos: 'lg:top-[11%] lg:left-[15%] xl:left-[19%]', align: 'right', floatDelay: 0, floatRange: 5 },
  { desktopPos: 'lg:top-[39%] lg:left-[11%] xl:left-[15%]', align: 'right', floatDelay: 0.7, floatRange: 6 },
  { desktopPos: 'lg:bottom-[15%] lg:left-[15%] xl:left-[19%]', align: 'right', floatDelay: 1.4, floatRange: 5 },
  { desktopPos: 'lg:top-[12%] lg:right-[15%] xl:right-[19%]', align: 'left', floatDelay: 1.1, floatRange: 6 },
  { desktopPos: 'lg:top-[40%] lg:right-[11%] xl:right-[15%]', align: 'left', floatDelay: 0.3, floatRange: 6 },
  { desktopPos: 'lg:bottom-[15%] lg:right-[15%] xl:right-[19%]', align: 'left', floatDelay: 1.8, floatRange: 5 },
  { desktopPos: 'lg:bottom-[2%] lg:left-1/2 lg:-translate-x-1/2', align: 'center', floatDelay: 0.5, floatRange: 4 },
];

interface GoogleTestimony {
  author: string;
  quote: string;
  angleDeg: number;
}

const OUTER_RING_TESTIMONIES: GoogleTestimony[] = [
  {
    author: 'Blue',
    quote: '“Cold ACs, free lockers, free water, and free Wi-Fi included with membership.”',
    angleDeg: 0,
  },
  {
    author: 'Jobert Hernandez',
    quote: '“No card needed, facial recognition on entry. Good view of Mayon from the stationary bike.”',
    angleDeg: 36,
  },
  {
    author: 'Jazareno Karl Emerson',
    quote: '“A welcoming space where everyone feels comfortable working out from day one.”',
    angleDeg: 72,
  },
  {
    author: 'Sarah May Guiriba',
    quote: '“Equipment is nice, well maintained, with a great variety of machines available.”',
    angleDeg: 108,
  },
  {
    author: 'Roy Manabat',
    quote: '“Clean, well lit and ventilated. Lots of beginner-friendly equipment with Face ID entry.”',
    angleDeg: 144,
  },
  {
    author: 'Blue',
    quote: '“Monthly subscription covers floor access, lockers, water, and Wi-Fi cleanly.”',
    angleDeg: 180,
  },
  {
    author: 'Jobert Hernandez',
    quote: '“Well-kept machines, free locker use, and drinking water included every visit.”',
    angleDeg: 216,
  },
  {
    author: 'Jazareno Karl Emerson',
    quote: '“The coaches and staff are friendly, supportive, and always willing to help.”',
    angleDeg: 252,
  },
  {
    author: 'Sarah May Guiriba',
    quote: '“Clean, organized, comfortable atmosphere with approachable front desk staff.”',
    angleDeg: 288,
  },
  {
    author: 'Roy Manabat',
    quote: '“Facial recognition entry for members adds everyday convenience and security.”',
    angleDeg: 324,
  },
];

const COMPACT_MARQUEE_TESTIMONIES = OUTER_RING_TESTIMONIES.slice(0, 5);

export function TourCinema() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) return;

      gsap.fromTo(
        '.tour-video-stage',
        { y: 28 },
        {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.15,
          },
        }
      );

      gsap.fromTo(
        '.tour-heading',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.to('.tour-orbit-ring', {
        rotation: 360,
        duration: 96,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.tour-orbit-card', {
        rotation: -360,
        duration: 96,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.mobile-reviews-track', {
        xPercent: -50,
        duration: 38,
        repeat: -1,
        ease: 'none',
      });

      gsap.utils.toArray<HTMLElement>('.tour-callout').forEach((el, idx) => {
        const range = INNER_FEATURE_POSITIONS[idx]?.floatRange ?? 5;
        const delay = INNER_FEATURE_POSITIONS[idx]?.floatDelay ?? 0;
        gsap.to(el, {
          y: -range,
          duration: 3.1 + idx * 0.25,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay,
        });
      });
    },
    { scope: sectionRef }
  );

  React.useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    vid.defaultMuted = true;
    vid.muted = true;
    vid.setAttribute('muted', '');
    vid.setAttribute('playsinline', '');
    vid.setAttribute('webkit-playsinline', '');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      vid.pause();
      return;
    }

    const tryPlay = () => {
      if (!vid.paused) return;
      vid.muted = true;
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Will retry on visibility or first touch gesture
        });
      }
    };

    tryPlay();

    const onReady = () => tryPlay();
    vid.addEventListener('loadeddata', onReady);
    vid.addEventListener('canplay', onReady);

    const onVisibility = () => {
      if (!document.hidden) tryPlay();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onFirstTouch = () => tryPlay();
    window.addEventListener('touchstart', onFirstTouch, { passive: true, once: true });
    window.addEventListener('pointerdown', onFirstTouch, { passive: true, once: true });

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            tryPlay();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(vid);
    }

    return () => {
      vid.removeEventListener('loadeddata', onReady);
      vid.removeEventListener('canplay', onReady);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('touchstart', onFirstTouch);
      window.removeEventListener('pointerdown', onFirstTouch);
      observer?.disconnect();
    };
  }, []);

  const syncChapter = React.useCallback((time: number) => {
    let idx = 0;
    for (let i = 0; i < TOUR_CHAPTERS.length; i += 1) {
      if (time >= TOUR_CHAPTERS[i].time - 0.12) {
        idx = i;
      }
    }
    setActiveIndex(idx);
  }, []);

  const seekToChapter = (chapter: TourChapter, idx: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    setActiveIndex(idx);
    const applySeek = () => {
      vid.currentTime = chapter.time;
      vid.play().catch((err) => console.warn('Video chapter seek deferred:', err));
    };
    if (vid.readyState >= 1) {
      applySeek();
    } else {
      vid.addEventListener('loadedmetadata', applySeek, { once: true });
      vid.load();
    }
  };

  const stepChapter = (delta: number) => {
    const nextIdx = (activeIndex + delta + TOUR_CHAPTERS.length) % TOUR_CHAPTERS.length;
    seekToChapter(TOUR_CHAPTERS[nextIdx], nextIdx);
  };

  const activeChapter = TOUR_CHAPTERS[activeIndex] ?? TOUR_CHAPTERS[0];

  return (
    <section
      ref={sectionRef}
      id="tour"
      className="relative z-20 pt-4 sm:pt-8 lg:pt-28 pb-16 sm:pb-24 lg:pb-40 bg-transparent overflow-x-clip overflow-y-visible"
    >
      {/* COMPACT & TABLET (< LG) SMOOTHLY SLIDING GOOGLE REVIEWS MARQUEE */}
      <div
        aria-label="Member reviews from Google Maps"
        className="lg:hidden relative z-10 w-full overflow-hidden mb-10 sm:mb-14 py-2"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r from-obsidian to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l from-obsidian to-transparent"
        />
        <div className="mobile-reviews-track flex w-max items-start gap-6 sm:gap-10 will-change-transform">
          {[...COMPACT_MARQUEE_TESTIMONIES, ...COMPACT_MARQUEE_TESTIMONIES].map((rev, i) => (
            <div
              key={`${rev.author}-mob-${i}`}
              className="w-[260px] sm:w-[300px] shrink-0 px-2 text-center select-none"
            >
              <p className="text-[13px] sm:text-sm leading-[1.5] text-zinc-400/85">
                {rev.quote}
              </p>
              <div className="mt-2 inline-flex items-center justify-center gap-1.5 text-[11px] font-medium text-zinc-500">
                <span>{rev.author}</span>
                <span className="inline-flex items-center gap-0.5 text-zinc-400">
                  <Star className="h-3 w-3 fill-current" strokeWidth={1.5} aria-hidden="true" />
                  <span className="tabular-nums">5.0</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP (>= LG) CIRCLING LARGER & PLENTIFUL DARKER-SHADE GOOGLE TESTIMONIES RING */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex absolute inset-0 z-0 items-center justify-center overflow-visible"
      >
        <div
          style={{
            width: 'clamp(880px, 78vw, 1140px)',
            height: 'clamp(880px, 78vw, 1140px)',
          }}
          className="tour-orbit-ring relative shrink-0 rounded-full border border-white/[0.035] will-change-transform"
        >
          {OUTER_RING_TESTIMONIES.map((rev) => {
            const rad = (rev.angleDeg * Math.PI) / 180;
            const leftPct = 50 + Math.cos(rad) * 50;
            const topPct = 50 + Math.sin(rad) * 50;

            return (
              <div
                key={`${rev.author}-${rev.angleDeg}`}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <div className="tour-orbit-card w-[240px] xl:w-[275px] text-center select-none will-change-transform">
                  <p className="text-[14px] xl:text-[15.5px] leading-[1.45] text-zinc-500/80 font-normal">
                    {rev.quote}
                  </p>
                  <div className="mt-2 inline-flex items-center justify-center gap-1.5 text-[11px] xl:text-xs font-medium text-zinc-600">
                    <span>{rev.author}</span>
                    <span className="inline-flex items-center gap-0.5 text-zinc-600/90">
                      <Star className="h-3 w-3 fill-current" strokeWidth={1.5} aria-hidden="true" />
                      <span className="tabular-nums">5.0</span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FOREGROUND STAGE: LARGE AUTOPLAYING VIGNETTE VIDEO + FRAMELESS FEATURE LABELS */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="tour-heading text-center max-w-lg mx-auto mb-6 lg:mb-2">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-chalk">
            Inside the floor.
          </h2>
        </div>

        <div className="relative mx-auto flex flex-col items-center justify-center lg:min-h-[680px]">
          <div className="tour-video-stage relative z-10 w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[520px] will-change-transform">
            <div className="relative h-[460px] sm:h-[560px] lg:h-[640px] w-full overflow-hidden bg-obsidian">
              <video
                ref={videoRef}
                src="/assets/video/tour.mp4"
                poster="/assets/img/sign.webp"
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
                disableRemotePlayback
                preload="auto"
                className="h-full w-full scale-[1.08] object-cover"
                onTimeUpdate={(e) => syncChapter(e.currentTarget.currentTime)}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 bg-[radial-gradient(ellipse_56%_58%_at_50%_50%,transparent_24%,rgba(5,5,7,0.74)_70%,#050507_98%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-1 -top-1 h-32 bg-gradient-to-b from-obsidian via-obsidian/80 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-1 -bottom-1 h-36 bg-gradient-to-t from-obsidian via-obsidian/85 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-y-1 -left-1 w-20 sm:w-28 bg-gradient-to-r from-obsidian via-obsidian/65 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-y-1 -right-1 w-20 sm:w-28 bg-gradient-to-l from-obsidian via-obsidian/65 to-transparent"
              />
            </div>
          </div>

          {/* MOBILE & TABLET (< LG): SMOOTH ONE-BY-ONE CENTERED CHAPTER TRANSITION */}
          <div className="mt-5 w-full max-w-[440px] lg:hidden relative z-20">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => stepChapter(-1)}
                aria-label="Previous floor zone"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-zinc-300 hover:border-white/30 hover:text-chalk active:scale-95 transition-[border-color,color,transform] duration-150 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <div className="min-w-0 flex-1 overflow-hidden text-center" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center"
                  >
                    <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                      {activeChapter.index} / 0{TOUR_CHAPTERS.length}
                    </span>
                    <span className="mt-1 font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-chalk">
                      {activeChapter.label}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => stepChapter(1)}
                aria-label="Next floor zone"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-zinc-300 hover:border-white/30 hover:text-chalk active:scale-95 transition-[border-color,color,transform] duration-150 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-3 min-h-[44px] flex items-start justify-center px-2 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${activeChapter.label}-detail`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center text-[13px] sm:text-sm text-zinc-300 leading-relaxed max-w-[38ch]"
                >
                  {activeChapter.detail}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Clean 7-Segment Visual Progress Hairlines */}
            <div className="mt-4 flex items-center justify-center gap-1.5 px-6" aria-hidden="true">
              {TOUR_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <span
                    key={chapter.label}
                    className={cn(
                      'block h-[2px] flex-1 rounded-full transition-[background-color,transform] duration-200',
                      isActive ? 'bg-chalk scale-y-125' : 'bg-white/15'
                    )}
                  />
                );
              })}
            </div>
          </div>

          {/* DESKTOP (>= LG) FLOATING FEATURE CALLOUTS RIGHT IN THE VIDEO VIGNETTE FADE */}
          <div className="hidden lg:block">
            {TOUR_CHAPTERS.map((chapter, idx) => {
              const pos = INNER_FEATURE_POSITIONS[idx] ?? INNER_FEATURE_POSITIONS[0];
              const isActive = idx === activeIndex;

              return (
                <button
                  key={chapter.label}
                  type="button"
                  onClick={() => seekToChapter(chapter, idx)}
                  onMouseEnter={() => seekToChapter(chapter, idx)}
                  className={cn(
                    'tour-callout group z-20 absolute max-w-[230px] cursor-pointer min-h-[44px] py-2 px-2 transition-[color,opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-chalk rounded-xl will-change-transform',
                    pos.desktopPos,
                    pos.align === 'right' ? 'text-right' : pos.align === 'center' ? 'text-center' : 'text-left'
                  )}
                >
                  <span
                    className={cn(
                      'block font-display text-base sm:text-lg font-medium tracking-tight transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] drop-shadow-[0_2px_12px_rgba(5,5,7,0.95)]',
                      isActive ? 'text-chalk' : 'text-zinc-400 group-hover:text-chalk'
                    )}
                  >
                    {chapter.label}
                  </span>
                  <p
                    className={cn(
                      'mt-1 text-xs leading-relaxed transition-[color,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] drop-shadow-[0_2px_10px_rgba(5,5,7,0.95)]',
                      isActive ? 'text-zinc-200 opacity-100' : 'text-zinc-500 opacity-80 group-hover:opacity-100'
                    )}
                  >
                    {chapter.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
