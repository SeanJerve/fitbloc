import * as React from 'react';
import { ArrowRight, QrCode } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TiltCard3D } from '@/components/fitbloc/TiltCard3D';
import { FITBLOC_CONTACT, type GuestPassRecord } from '@/data/fitblocData';

interface PortalViewProps {
  activePass: GuestPassRecord | null;
  onVerifyGcash: (refNumber: string) => void;
  onSwitchView: (view: 'flagship' | 'proposal' | 'portal' | 'admin') => void;
}

export function PortalView({ activePass, onVerifyGcash, onSwitchView }: PortalViewProps) {
  const [secondsLeft, setSecondsLeft] = React.useState(7 * 3600 + 42 * 60 + 15);
  const [gcashRef, setGcashRef] = React.useState('');

  React.useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const h = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const s = String(secondsLeft % 60).padStart(2, '0');

  const displayPassId = activePass?.passId || 'FB-2026-8942-DG';
  const displayName = activePass?.memberName || 'Walk-In Assessment Guest';
  const displayTier = activePass?.tier || 'Complimentary Fitness Assessment Pass';
  const displayWindow = activePass?.visitTime || 'After work (5 PM – 9 PM)';
  const isGcashVerified = Boolean(activePass?.verifiedGcashRef);

  const handleGcashSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = gcashRef.replace(/\D/g, '');
    if (digits.length < 6) {
      toast.error('Enter at least 6 numeric digits from a GCash or Maya receipt.');
      return;
    }
    onVerifyGcash(digits);
    setGcashRef('');
    toast.success(`GCash Ref #${digits} verified`, {
      description: 'Synced immediately with the Tier 3 Staff Turnstile Console.',
    });
  };

  return (
    <div className="bg-white text-[#0A0A0B] pt-28 pb-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              Tier 2 Prototype · Member Pass Portal
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0A0A0B]">
              Digital Access Pass.
            </h1>
          </div>
          <Button variant="ink" size="sm" onClick={() => onSwitchView('admin')}>
            Test Scan in Staff Console
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive 3D Brushed-Carbon Pass Card */}
          <div className="lg:col-span-7">
            <TiltCard3D maxTilt={8} glareOpacity={0.18} className="group rounded-[30px]">
              <div className="card-brushed-carbon rounded-[30px] border border-white/15 p-6 sm:p-9 text-white shadow-[0_32px_80px_rgba(10,10,11,0.25)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                      {FITBLOC_CONTACT.brand} · Daraga
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-white">{displayName}</p>
                  </div>
                  <span className="rounded-full bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#0A0A0B]">
                    {isGcashVerified ? 'GCASH VERIFIED' : 'ACTIVE PASS'}
                  </span>
                </div>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-[20px] bg-white p-5 text-[#0A0A0B]">
                    <QrCode className="h-36 w-36 stroke-[1.35]" />
                    <span className="mt-2 font-mono text-xs font-semibold tracking-wider tabular-nums">
                      {displayPassId}
                    </span>
                  </div>

                  <div className="sm:col-span-7 space-y-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">Access Tier</p>
                      <p className="mt-0.5 text-base font-semibold text-white">{displayTier}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">Booked Window</p>
                      <p className="mt-0.5 text-sm text-zinc-300">{displayWindow}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">Session Validity</p>
                      <p className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-white">
                        {h}:{m}:{s}
                      </p>
                    </div>
                    {activePass?.verifiedGcashRef && (
                      <div className="inline-flex rounded-full border border-white/25 bg-white/10 px-3.5 py-1 font-mono text-xs text-white">
                        Ref #{activePass.verifiedGcashRef}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>

          {/* Right: GCash / Maya Verification */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[26px] border border-zinc-200 bg-[#FAFAFB] p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                Payment Verification
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#0A0A0B]">
                GCash / Maya Receipt Check
              </h2>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                Demo how Fitbloc guests upgrade from a free assessment to a verified day-pass or monthly plan by submitting their GCash/Maya reference number.
              </p>

              <form onSubmit={handleGcashSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label htmlFor="gcash-ref" className="block font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-2">
                    Reference Number (6–13 digits)
                  </label>
                  <Input
                    id="gcash-ref"
                    type="text"
                    inputMode="numeric"
                    placeholder="e.g. 9024817263"
                    value={gcashRef}
                    onChange={(e) => setGcashRef(e.target.value)}
                  />
                </div>
                <Button type="submit" variant="ink" className="w-full">
                  Verify Payment Reference
                </Button>
              </form>
            </div>

            <p className="text-xs text-zinc-500 leading-relaxed px-1">
              All mobile numbers and identifiers remain masked (`0917-***-**89`) under RA 10173 (Philippine Data Privacy Act of 2012).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
