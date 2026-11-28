import * as React from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Toaster } from 'sonner';
import { Button } from '@/components/ui/button';
import { AdminView } from '@/components/fitbloc/AdminView';
import { FitblocMark } from '@/components/fitbloc/FitblocMark';
import { FlagshipView } from '@/components/fitbloc/FlagshipView';
import { PortalView } from '@/components/fitbloc/PortalView';
import { ProposalView } from '@/components/fitbloc/ProposalView';
import { FITBLOC_CONTACT, type GuestPassRecord } from '@/data/fitblocData';
import { buildFitblocMessengerUrl, cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.85 });

type AppSurface = 'flagship' | 'proposal' | 'portal' | 'admin';

const SUITE_TABS: { id: AppSurface; label: string }[] = [
  { id: 'proposal', label: 'Proposal' },
  { id: 'portal', label: 'Member Pass' },
  { id: 'admin', label: 'Staff Console' },
];

const MESSENGER_CTA = buildFitblocMessengerUrl(
  'Hi Fitbloc Gym Daraga! I would like to book a free fitness assessment and ask about current membership rates.'
);

function loadSavedPass(): GuestPassRecord | null {
  try {
    const raw = localStorage.getItem('fitbloc_guest_pass');
    return raw ? (JSON.parse(raw) as GuestPassRecord) : null;
  } catch (err) {
    console.warn('Unable to read saved Fitbloc pass:', err);
    return null;
  }
}

export function App() {
  const [activeSurface, setActiveSurface] = React.useState<AppSurface>('flagship');
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [activePass, setActivePass] = React.useState<GuestPassRecord | null>(() => loadSavedPass());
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
    window.addEventListener('load', onLoad);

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

  React.useEffect(() => {
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(raf);
  }, [activeSurface]);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const switchView = (next: AppSurface) => {
    setActiveSurface(next);
    scrollToTop();
  };

  const handlePassIssued = (pass: GuestPassRecord) => {
    setActivePass(pass);
    try {
      localStorage.setItem('fitbloc_guest_pass', JSON.stringify(pass));
    } catch (err) {
      console.warn('Unable to persist guest pass:', err);
    }
  };

  const handleVerifyGcash = (refNumber: string) => {
    const updated: GuestPassRecord = activePass
      ? { ...activePass, verifiedGcashRef: refNumber }
      : {
          passId: 'FB-2026-8942-DG',
          memberName: 'Walk-In Assessment Guest',
          maskedPhone: 'Not provided',
          goal: 'Build strength & muscle',
          visitTime: 'After work (5 PM to 9 PM)',
          tier: 'GCash Verified Day Pass',
          verifiedGcashRef: refNumber,
          createdAt: new Date().toISOString(),
        };
    handlePassIssued(updated);
  };

  const isFlagship = activeSurface === 'flagship';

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
            'fixed inset-x-0 top-0 z-[100] no-print pt-[env(safe-area-inset-top)] transition-[background-color,border-color,padding,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isScrolled || !isFlagship
              ? 'bg-obsidian/84 backdrop-blur-2xl border-b border-white/[0.08] py-2.5 sm:py-3'
              : 'bg-gradient-to-b from-obsidian/75 to-transparent border-b border-transparent py-3.5 sm:py-5'
          )}
        >
          <div className="w-full px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                if (!isFlagship) switchView('flagship');
                else scrollToTop();
              }}
              aria-label="Fitbloc Gym Daraga home"
              className="flex items-center min-h-[44px] min-w-[44px] cursor-pointer text-chalk hover:opacity-80 active:scale-95 transition-[opacity,transform] duration-150"
            >
              <FitblocMark className="h-7 sm:h-8 w-auto text-chalk" />
            </button>

            {!isFlagship && (
              <nav aria-label="Client proposal suite navigation" className="hidden md:flex items-center gap-7">
                {SUITE_TABS.map((tab) => {
                  const active = activeSurface === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => switchView(tab.id)}
                      className={cn(
                        'relative min-h-[44px] px-1 text-xs font-medium tracking-wide cursor-pointer transition-colors',
                        active ? 'text-chalk' : 'text-zinc-500 hover:text-zinc-200'
                      )}
                    >
                      {tab.label}
                      {active && (
                        <motion.span
                          layoutId="suite-editorial-line"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-x-0 bottom-1.5 h-px bg-chalk"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            )}

            <div className="flex items-center gap-2 sm:gap-3">
              {isFlagship ? (
                <>
                  <a
                    href={FITBLOC_CONTACT.phoneHref}
                    className="hidden lg:inline-flex items-center px-2.5 font-mono text-xs tracking-[0.06em] text-zinc-400 hover:text-chalk transition-colors tabular-nums min-h-[44px]"
                  >
                    {FITBLOC_CONTACT.phoneDisplay}
                  </a>
                  <Button asChild variant="white" size="sm" className="px-4 sm:px-5 text-xs sm:text-[13px]">
                    <a href={MESSENGER_CTA} target="_blank" rel="noopener noreferrer">
                      Book Visit
                      <ArrowUpRight className="h-3.5 w-3.5 hidden sm:inline" strokeWidth={2} aria-hidden="true" />
                    </a>
                  </Button>
                </>
              ) : (
                <Button variant="glass" size="sm" onClick={() => switchView('flagship')}>
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  Website
                </Button>
              )}
            </div>
          </div>
        </header>

        <main id="main" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSurface}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {activeSurface === 'flagship' && (
                <FlagshipView onSwitchView={switchView} onScrollTop={scrollToTop} />
              )}
              {activeSurface === 'proposal' && <ProposalView onSwitchView={switchView} />}
              {activeSurface === 'portal' && (
                <PortalView
                  activePass={activePass}
                  onVerifyGcash={handleVerifyGcash}
                  onSwitchView={switchView}
                />
              )}
              {activeSurface === 'admin' && <AdminView activePass={activePass} />}
            </motion.div>
          </AnimatePresence>
        </main>

        {!isFlagship && (
          <footer className="border-t border-white/[0.07] bg-obsidian py-10 no-print">
            <div className="w-full px-5 sm:px-8 lg:px-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <FitblocMark className="h-7 w-auto text-chalk" />
              <Button variant="glass" size="sm" onClick={() => switchView('flagship')}>
                Back to Flagship Website
              </Button>
            </div>
          </footer>
        )}

        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            className: 'border border-white/15 bg-obsidian-elevated text-zinc-100',
          }}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
