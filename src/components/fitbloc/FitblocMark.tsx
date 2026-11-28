import { cn } from '@/lib/utils';

export function FitblocMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="37 44.5 126 130"
      aria-hidden="true"
      className={cn('h-6 w-6 shrink-0', className)}
    >
      <g fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        <polygon points="98,47.5 159.5,47.5 144,77.5 80,77.5" />
        <polygon points="40,72.5 83,72.5 96.5,99 55,99" />
        <polygon points="92,95 133,95 89.5,171 70.5,138" />
      </g>
    </svg>
  );
}
