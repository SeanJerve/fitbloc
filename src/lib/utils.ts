import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function maskPhMobile(rawPhone: string): string {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.length < 10) return 'Not provided';
  return `${digits.slice(0, 4)}-***-**${digits.slice(-2)}`;
}

export function maskMemberName(fullName: string): string {
  return String(fullName || 'Guest')
    .trim()
    .split(/\s+/)
    .map((part) => (part.length > 1 ? `${part[0]}***` : part))
    .join(' ');
}

export interface ManilaClubStatus {
  isOpen: boolean;
  label: string;
  dayIndex: number;
}

const HOURS_MAP: Record<number, [number, number]> = {
  0: [10, 22],
  1: [5, 22],
  2: [5, 22],
  3: [5, 22],
  4: [5, 22],
  5: [5, 22],
  6: [5, 22],
};

function fmtHour(h: number): string {
  return `${((h + 11) % 12) + 1} ${h < 12 ? 'AM' : 'PM'}`;
}

export function getManilaClubStatus(): ManilaClubStatus {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(new Date());

    const getPart = (type: string) => parts.find((p) => p.type === type)?.value;
    const dayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(getPart('weekday') || '');
    const hour = Number(getPart('hour') || 0) + Number(getPart('minute') || 0) / 60;

    if (dayIndex < 0) {
      return { isOpen: true, label: 'Open daily in Daraga, Albay', dayIndex: 1 };
    }

    const [open, close] = HOURS_MAP[dayIndex];
    const isOpen = hour >= open && hour < close;
    if (isOpen) {
      return { isOpen: true, label: `Open now until ${fmtHour(close)} (PHT)`, dayIndex };
    }
    if (hour < open) {
      return { isOpen: false, label: `Opens today at ${fmtHour(open)} (PHT)`, dayIndex };
    }
    const nextOpen = HOURS_MAP[(dayIndex + 1) % 7][0];
    return { isOpen: false, label: `Opens tomorrow at ${fmtHour(nextOpen)} (PHT)`, dayIndex };
  } catch (err) {
    console.warn('Manila clock formatting fallback:', err);
    return { isOpen: true, label: 'Open daily in Daraga, Albay', dayIndex: 1 };
  }
}

export function buildFitblocMessengerUrl(message: string): string {
  return `https://m.me/fitblocgym?text=${encodeURIComponent(message)}`;
}

export function buildSeanConfirmMessengerUrl(tierName: string, pricePhp: number): string {
  const text = `Hi Sean! Fitbloc Gym Daraga would like to proceed with ${tierName} (PHP ${pricePhp.toLocaleString('en-PH')}). Let us schedule Sprint 1 kickoff.`;
  return `https://m.me/seanjerve?text=${encodeURIComponent(text)}`;
}
