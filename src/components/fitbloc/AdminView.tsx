import * as React from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  FITBLOC_CONTACT,
  INITIAL_TURNSTILE_LOGS,
  type GuestPassRecord,
  type TurnstileLogEntry,
} from '@/data/fitblocData';
import { maskMemberName } from '@/lib/utils';

interface AdminViewProps {
  activePass: GuestPassRecord | null;
}

export function AdminView({ activePass }: AdminViewProps) {
  const [passInput, setPassInput] = React.useState(activePass?.passId || 'FB-2026-8942-DG');
  const [checkins, setCheckins] = React.useState(142);
  const [floorCount, setFloorCount] = React.useState(28);
  const [logs, setLogs] = React.useState<TurnstileLogEntry[]>(INITIAL_TURNSTILE_LOGS);

  React.useEffect(() => {
    if (activePass?.passId) {
      setPassInput(activePass.passId);
    }
  }, [activePass?.passId]);

  const handleVerifyScan = (e: React.FormEvent) => {
    e.preventDefault();
    const code = (passInput.trim() || 'FB-2026-8942-DG').slice(0, 24);
    const now = new Date();
    const timeStr = [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map((n) => String(n).padStart(2, '0'))
      .join(':');

    const newEntry: TurnstileLogEntry = {
      id: `log-${Date.now()}`,
      time: timeStr,
      passId: code.replace('-DG', ''),
      memberMasked: maskMemberName(activePass?.memberName || 'Guest Lifter'),
      accessType: activePass?.verifiedGcashRef ? 'GCash Verified Pass' : 'Digital Assessment Pass',
      verification: activePass?.verifiedGcashRef
        ? `GCash #${activePass.verifiedGcashRef.slice(-5)}`
        : 'Front-Desk QR Scan',
      status: 'GRANTED',
    };

    setLogs((prev) => [newEntry, ...prev]);
    setCheckins((prev) => prev + 1);
    setFloorCount((prev) => prev + 1);
    toast.success(`Access Granted · ${newEntry.passId}`, {
      description: `${newEntry.memberMasked} logged with RA 10173 masking.`,
    });
  };

  return (
    <div className="bg-white text-[#0A0A0B] pt-28 pb-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
            Tier 3 Operations Console · {FITBLOC_CONTACT.shortAddress}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#0A0A0B]">
            Staff Turnstile Console.
          </h1>
        </div>

        {/* Clean Typographic Monochrome KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-zinc-200 mb-10">
          <div className="p-5 sm:p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">Today Check-Ins</p>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#0A0A0B]">{checkins}</p>
            <p className="mt-1 text-xs text-zinc-500">Face ID + QR Passes</p>
          </div>

          <div className="p-5 sm:p-6 border-l border-zinc-200 bg-[#0A0A0B] text-white">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">Live On Floor</p>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums">{floorCount}</p>
            <p className="mt-1 text-xs text-zinc-300">Optimal capacity</p>
          </div>

          <div className="p-5 sm:p-6 border-t lg:border-t-0 lg:border-l border-zinc-200">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">Biometric Gate</p>
            <p className="mt-2 font-display text-2xl font-bold text-[#0A0A0B]">Online · 14ms</p>
            <p className="mt-1 text-xs text-zinc-500">2/F Doña Maria Entrance</p>
          </div>

          <div className="p-5 sm:p-6 border-t border-l lg:border-t-0 border-zinc-200">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">Privacy</p>
            <p className="mt-2 font-display text-2xl font-bold text-[#0A0A0B]">RA 10173</p>
            <p className="mt-1 text-xs text-zinc-500">PII auto-masked on desk UI</p>
          </div>
        </div>

        {/* Scanner Form + Live Audit Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 rounded-[26px] border border-zinc-200 bg-[#FAFAFB] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
              Front-Desk Check-In
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-[#0A0A0B]">Validate Pass</h2>
            <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
              Scan or enter a Fitbloc Pass ID from the Website or Member Portal to log a live entry event.
            </p>

            <form onSubmit={handleVerifyScan} className="mt-5 space-y-3.5">
              <div>
                <label htmlFor="turnstile-pass" className="block font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-2">
                  Pass ID
                </label>
                <Input
                  id="turnstile-pass"
                  type="text"
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                />
              </div>
              <Button type="submit" variant="ink" className="w-full">
                Validate &amp; Grant Entry
              </Button>
            </form>
          </div>

          <div className="lg:col-span-8 rounded-[26px] border border-zinc-200 bg-white p-6">
            <div className="flex items-center justify-between gap-2 mb-5">
              <h2 className="font-display text-xl font-bold text-[#0A0A0B]">Live Turnstile Audit Log</h2>
              <span className="font-mono text-xs text-zinc-400">{logs.length} recent events</span>
            </div>

            <div className="table-container overflow-x-auto">
              <table className="responsive-table w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                    <th className="py-3 pr-4">Time</th>
                    <th className="py-3 pr-4">Pass ID</th>
                    <th className="py-3 pr-4">Member (Masked)</th>
                    <th className="py-3 pr-4">Verification</th>
                    <th className="py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-sm">
                  {logs.map((row) => (
                    <tr key={row.id} className="hover:bg-[#FAFAFB] transition-colors">
                      <td className="py-3.5 pr-4 font-mono text-xs tabular-nums text-zinc-500">{row.time}</td>
                      <td className="py-3.5 pr-4 font-mono text-xs font-semibold tabular-nums text-[#0A0A0B]">{row.passId}</td>
                      <td className="py-3.5 pr-4 font-medium text-[#0A0A0B]">{row.memberMasked}</td>
                      <td className="py-3.5 pr-4 text-zinc-500">{row.verification}</td>
                      <td className="py-3.5 text-right">
                        <span className="inline-flex rounded-full bg-[#0A0A0B] px-3 py-1 font-mono text-[10px] font-semibold text-white">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
