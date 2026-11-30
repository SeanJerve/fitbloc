import * as React from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FitblocMark } from '@/components/fitbloc/FitblocMark';
import { FlagshipView } from '@/components/fitbloc/FlagshipView';
import { FITBLOC_CONTACT } from '@/data/fitblocData';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.85 });

export function App() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const lenisRef = React.useRef<Lenis | null>(null);

  React.useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      anchors: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onLoad = () => ScrollTrigger.refresh();
    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', onLoad, { once: true });
    }

    return () => {
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenisRef.current && !reduceMotion) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-obsidian text-zinc-100">
        <a
          href="#main"
          className="fixed -top-24 left-4 z-[200] inline-flex min-h-[44px] items-center rounded-full bg-chalk px-5 py-2.5 text-sm font-semibold text-obsidian focus:top-4"
        >
          Skip to main content
        </a>

        <header
          className={cn(
            'fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color,padding,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isScrolled
              ? 'bg-obsidian/84 backdrop-blur-2xl border-b border-white/[0.08] pt-[calc(0.625rem+env(safe-area-inset-top))] pb-2.5 sm:pt-[calc(0.75rem+env(safe-area-inset-top))] sm:pb-3'
              : 'bg-gradient-to-b from-obsidian/75 to-transparent border-b border-transparent pt-[calc(0.875rem+env(safe-area-inset-top))] pb-3.5 sm:pt-[calc(1.25rem+env(safe-area-inset-top))] sm:pb-5'
          )}
        >
          <div className="w-full px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Fitbloc Gym Daraga home"
              className="flex items-center min-h-[44px] min-w-[44px] cursor-pointer text-chalk hover:opacity-80 active:scale-95 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <FitblocMark className="h-7 sm:h-8 w-auto text-chalk" />
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={FITBLOC_CONTACT.phoneHref}
                className="hidden lg:inline-flex items-center px-2.5 font-mono text-xs tracking-[0.06em] text-zinc-400 hover:text-chalk transition-colors duration-300 tabular-nums min-h-[44px]"
              >
                {FITBLOC_CONTACT.phoneDisplay}
              </a>
              <Button asChild variant="white" size="sm" className="px-4 sm:px-5 text-xs sm:text-[13px]">
                <a href={FITBLOC_CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                  Book Visit
                  <ArrowUpRight className="h-3.5 w-3.5 hidden sm:inline" strokeWidth={2} aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </header>

        <main id="main" className="flex-1">
          <FlagshipView />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
