import * as React from 'react';
import { cn } from '@/lib/utils';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        'flex min-h-[48px] w-full rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-[15px] text-white placeholder:text-zinc-500 transition-[border-color,background-color] duration-150 focus-visible:border-white/45 focus-visible:bg-white/[0.07] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';
