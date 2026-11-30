import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full text-sm font-semibold min-h-[44px] min-w-[44px] cursor-pointer select-none will-change-transform transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.975] disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chalk',
  {
    variants: {
      variant: {
        white:
          'bg-chalk text-obsidian border border-chalk hover:bg-chalk-hover shadow-[0_8px_28px_rgba(247,247,248,0.14)]',
        glass:
          'bg-white/[0.07] text-chalk border border-white/[0.15] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] hover:bg-white/[0.13] hover:border-white/30',
        ink: 'bg-obsidian-elevated text-chalk border border-white/15 hover:bg-obsidian-card',
        outline:
          'bg-transparent text-zinc-200 border border-white/[0.16] hover:border-white/40 hover:text-chalk hover:bg-white/[0.06]',
        outlineDark:
          'bg-transparent text-chalk border border-white/20 hover:bg-white/10 hover:border-white/45',
        ghost: 'bg-transparent text-zinc-400 hover:text-chalk hover:bg-white/[0.06]',
      },
      size: {
        default: 'px-6 py-2.5 min-h-[46px]',
        sm: 'px-4 py-2 min-h-[44px] text-[13px]',
        lg: 'px-7 py-3.5 min-h-[52px] text-[15px]',
        icon: 'h-11 w-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'white',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/**
 * Subtle 3D perspective tilt driven imperatively (zero React re-renders on pointermove),
 * honoring prefers-reduced-motion and touch ergonomics.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, style, onPointerMove, onPointerLeave, children, ...props }, ref) => {
    const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
      onPointerMove?.(e as React.PointerEvent<HTMLButtonElement>);
      if (e.pointerType === 'touch') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / Math.max(1, rect.width);
      const py = (e.clientY - rect.top) / Math.max(1, rect.height);
      const ry = ((px - 0.5) * 5).toFixed(2);
      const rx = ((0.5 - py) * 5).toFixed(2);
      el.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    };

    const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
      onPointerLeave?.(e as React.PointerEvent<HTMLButtonElement>);
      e.currentTarget.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg)';
    };

    if (asChild) {
      return (
        <Slot
          ref={ref}
          data-slot="button"
          style={style}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className={cn(buttonVariants({ variant, size, className }))}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        data-slot="button"
        style={style}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
      </button>
    );
  }
);
Button.displayName = 'Button';
