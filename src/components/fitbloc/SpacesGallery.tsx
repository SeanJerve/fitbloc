import * as React from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CollagePhoto {
  src: string;
  alt: string;
  aspect: string;
}

const COL_1: CollagePhoto[] = [
  { src: '/assets/img/wide3.webp', alt: 'Fitbloc main air-conditioned gym floor', aspect: 'aspect-[4/3]' },
  { src: '/assets/img/cable.webp', alt: 'Multi-angle cable tower stations', aspect: 'aspect-[16/11]' },
];

const COL_2: CollagePhoto[] = [
  { src: '/assets/img/logo_wall.webp', alt: 'Fitbloc backlit 3D wall signage', aspect: 'aspect-[4/4.1]' },
  { src: '/assets/img/lockers.webp', alt: 'Complimentary numbered member lockers', aspect: 'aspect-[16/10]' },
];

const COL_3: CollagePhoto[] = [
  { src: '/assets/img/rack.webp', alt: 'Commercial power racks and lifting benches', aspect: 'aspect-[16/11]' },
  { src: '/assets/img/treadmills.webp', alt: 'Window-facing commercial cardio treadmills', aspect: 'aspect-[4/3.6]' },
];

const COL_4: CollagePhoto[] = [
  { src: '/assets/img/dumbbells.webp', alt: 'Full commercial dumbbell bay', aspect: 'aspect-[4/3]' },
  { src: '/assets/img/legpress.webp', alt: 'Plate-loaded lower body leg press', aspect: 'aspect-[16/11]' },
];

const ALL_PHOTOS: CollagePhoto[] = [...COL_1, ...COL_2, ...COL_3, ...COL_4];

const MOBILE_LOOKBOOK: { photo: CollagePhoto; globalIdx: number; wide?: boolean }[] = [
  { photo: COL_1[0], globalIdx: 0, wide: true },
  { photo: COL_2[0], globalIdx: 2 },
  { photo: COL_3[0], globalIdx: 4 },
  { photo: COL_4[0], globalIdx: 6 },
  { photo: COL_3[1], globalIdx: 5 },
  { photo: COL_2[1], globalIdx: 3, wide: true },
  { photo: COL_1[1], globalIdx: 1 },
  { photo: COL_4[1], globalIdx: 7 },
];

interface RepelTileProps {
  photo: CollagePhoto;
  overrideAspect?: string;
  extraClass?: string;
  onOpen: () => void;
}

function RepelTile({ photo, overrideAspect, extraClass, onOpen }: RepelTileProps) {
  return (
    <div className={cn('perspective-1400', extraClass)}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open photograph: ${photo.alt}`}
        className={cn(
          'repel-tile group relative block w-full overflow-hidden rounded-[16px] sm:rounded-[20px] border border-white/[0.08] bg-obsidian-elevated cursor-pointer will-change-transform transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30 hover:shadow-[0_24px_60px_rgba(0,0,0,0.75)] focus-visible:outline-2 focus-visible:outline-chalk',
          overrideAspect || photo.aspect
        )}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          width={1080}
          height={1920}
          decoding="async"
          className="h-full w-full object-cover brightness-[0.86] contrast-[1.04] transition-[filter] duration-300 group-hover:brightness-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/[0.04] opacity-65 transition-opacity duration-300 group-hover:opacity-15"
        />
      </button>
    </div>
  );
}

export function SpacesGallery() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion || !sectionRef.current) return;

      const columnSpeeds = [
        { sel: '.gallery-col-1', from: 24, to: -24 },
        { sel: '.gallery-col-2', from: -22, to: 22 },
        { sel: '.gallery-col-3', from: 26, to: -26 },
        { sel: '.gallery-col-4', from: -20, to: 20 },
      ];

      columnSpeeds.forEach(({ sel, from, to }) => {
        gsap.fromTo(
          sel,
          { y: from },
          {
            y: to,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.15,
            },
          }
        );
      });

      gsap.fromTo(
        '.repel-tile',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power4.out',
          stagger: 0.05,
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );

      if (window.matchMedia('(pointer: coarse)').matches) return;

      const tiles = gsap.utils.toArray<HTMLElement>('.repel-tile');
      const setters = tiles.map((tile) => ({
        tile,
        xTo: gsap.quickTo(tile, 'x', { duration: 0.48, ease: 'power3.out' }),
        yTo: gsap.quickTo(tile, 'y', { duration: 0.48, ease: 'power3.out' }),
        rxTo: gsap.quickTo(tile, 'rotateX', { duration: 0.48, ease: 'power3.out' }),
        ryTo: gsap.quickTo(tile, 'rotateY', { duration: 0.48, ease: 'power3.out' }),
      }));

      const sectionEl = sectionRef.current;
      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        const radius = 380;
        for (const item of setters) {
          const rect = item.tile.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const vx = cx - e.clientX;
          const vy = cy - e.clientY;
          const dist = Math.hypot(vx, vy);

          if (dist < radius) {
            const strength = Math.pow(1 - dist / radius, 1.45);
            const normDist = Math.max(dist, 24);
            item.xTo((vx / normDist) * strength * 22);
            item.yTo((vy / normDist) * strength * 22);
            item.ryTo((vx / radius) * strength * 9);
            item.rxTo(-(vy / radius) * strength * 9);
          } else {
            item.xTo(0);
            item.yTo(0);
            item.rxTo(0);
            item.ryTo(0);
          }
        }
      };

      const onPointerLeave = () => {
        for (const item of setters) {
          item.xTo(0);
          item.yTo(0);
          item.rxTo(0);
          item.ryTo(0);
        }
      };

      sectionEl.addEventListener('pointermove', onPointerMove);
      sectionEl.addEventListener('pointerleave', onPointerLeave);

      return () => {
        sectionEl.removeEventListener('pointermove', onPointerMove);
        sectionEl.removeEventListener('pointerleave', onPointerLeave);
      };
    },
    { scope: sectionRef }
  );

  const activePhoto = lightboxIdx !== null ? ALL_PHOTOS[lightboxIdx] ?? null : null;

  const stepPhoto = React.useCallback(
    (delta: number) => {
      if (lightboxIdx === null) return;
      setLightboxIdx((lightboxIdx + delta + ALL_PHOTOS.length) % ALL_PHOTOS.length);
    },
    [lightboxIdx]
  );

  React.useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') stepPhoto(1);
      if (e.key === 'ArrowLeft') stepPhoto(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, stepPhoto]);

  return (
    <section
      ref={sectionRef}
      id="spaces"
      className="relative z-20 py-16 sm:py-20 lg:py-24 bg-obsidian border-t border-white/[0.06] overflow-hidden"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10">
        {/* Mobile 2-Column Flush Editorial Lookbook */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {MOBILE_LOOKBOOK.map(({ photo, globalIdx, wide }) => (
            <RepelTile
              key={`${photo.src}-mob`}
              photo={photo}
              overrideAspect={wide ? 'aspect-[16/10]' : 'aspect-[4/4.2]'}
              extraClass={wide ? 'col-span-2' : ''}
              onOpen={() => setLightboxIdx(globalIdx)}
            />
          ))}
        </div>

        {/* Desktop & Tablet Full-Width 4-Column Alternating GSAP Parallax + Pointer-Repelling Collage */}
        <div className="hidden md:grid md:grid-cols-4 gap-3.5 lg:gap-4 items-center">
          <div className="gallery-col-1 flex flex-col gap-3.5 lg:gap-4 will-change-transform">
            {COL_1.map((p, i) => (
              <RepelTile key={p.src} photo={p} onOpen={() => setLightboxIdx(i)} />
            ))}
          </div>

          <div className="gallery-col-2 flex flex-col gap-3.5 lg:gap-4 will-change-transform">
            {COL_2.map((p, i) => (
              <RepelTile key={p.src} photo={p} onOpen={() => setLightboxIdx(2 + i)} />
            ))}
          </div>

          <div className="gallery-col-3 flex flex-col gap-3.5 lg:gap-4 will-change-transform">
            {COL_3.map((p, i) => (
              <RepelTile key={p.src} photo={p} onOpen={() => setLightboxIdx(4 + i)} />
            ))}
          </div>

          <div className="gallery-col-4 flex flex-col gap-3.5 lg:gap-4 will-change-transform">
            {COL_4.map((p, i) => (
              <RepelTile key={p.src} photo={p} onOpen={() => setLightboxIdx(6 + i)} />
            ))}
          </div>
        </div>
      </div>

      {/* Concentric-Squircle Frosted Glass Lightbox */}
      <Dialog open={Boolean(activePhoto)} onOpenChange={(open) => !open && setLightboxIdx(null)}>
        <DialogContent className="w-[min(94vw,880px)] border-white/15 bg-obsidian-elevated/84 backdrop-blur-2xl p-4 sm:p-5">
          {activePhoto && (
            <div>
              <DialogTitle className="sr-only">{activePhoto.alt}</DialogTitle>
              <DialogDescription className="sr-only">Fitbloc Gym Daraga floor photograph</DialogDescription>

              <div className="mt-10 sm:mt-8 flex h-[48vh] sm:h-[62vh] w-full items-center justify-center overflow-hidden rounded-[14px] border border-white/10 bg-obsidian/70">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.src}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    width={1080}
                    height={1920}
                    loading="eager"
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-contain"
                  />
                </AnimatePresence>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 px-1">
                <span className="min-w-0 text-xs sm:text-sm text-zinc-200 truncate">
                  {activePhoto.alt}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepPhoto(-1)}
                    aria-label="Previous photograph"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-chalk backdrop-blur-md hover:bg-chalk hover:text-obsidian active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPhoto(1)}
                    aria-label="Next photograph"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-chalk backdrop-blur-md hover:bg-chalk hover:text-obsidian active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
