import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full text-sm font-semibold min-h-[44px] min-w-[44px] cursor-pointer select-none will-change-transform transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chalk',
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
 * Every Fitbloc button inherits brushed-carbon 3D perspective tilt + cursor specular
 * glare physics on fine pointers, while honoring prefers-reduced-motion and touch ergonomics.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, style, onPointerMove, onPointerLeave, children, ...props }, ref) => {
    const [tiltStyle, setTiltStyle] = React.useState<{
      transform: string;
      gx: number;
      gy: number;
      active: boolean;
    }>({ transform: 'perspective(700px) rotateX(0deg) rotateY(0deg)', gx: 50, gy: 50, active: false });

    const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
      onPointerMove?.(e);
      if (e.pointerType === 'touch') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / Math.max(1, rect.width);
      const py = (e.clientY - rect.top) / Math.max(1, rect.height);
      const ry = ((px - 0.5) * 10).toFixed(2);
      const rx = ((0.5 - py) * 10).toFixed(2);
      setTiltStyle({
        transform: `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`,
        gx: Math.round(px * 100),
        gy: Math.round(py * 100),
        active: true,
      });
    };

    const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
      onPointerLeave?.(e);
      setTiltStyle({
        transform: 'perspective(700px) rotateX(0deg) rotateY(0deg)',
        gx: 50,
        gy: 50,
        active: false,
      });
    };

    const glareColor = variant === 'white' ? 'rgba(5,5,7,0.1)' : 'rgba(255,255,255,0.22)';
    const combinedStyle: React.CSSProperties = {
      transform: tiltStyle.transform,
      ...style,
    };

    if (asChild) {
      return (
        <Slot
          ref={ref}
          data-slot="button"
          style={combinedStyle}
          onPointerMove={handlePointerMove as React.PointerEventHandler<HTMLElement>}
          onPointerLeave={handlePointerLeave as React.PointerEventHandler<HTMLElement>}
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
        style={combinedStyle}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle 85px at ${tiltStyle.gx}% ${tiltStyle.gy}%, ${glareColor}, transparent 70%)`,
            opacity: tiltStyle.active ? 1 : 0,
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
        />
        <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
      </button>
    );
  }
);
Button.displayName = 'Button';
