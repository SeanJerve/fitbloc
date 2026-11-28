import * as React from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
}

/**
 * True physical 3D perspective card with spring-damped rotateX/rotateY
 * and a dynamic optical specular light reflection following pointer coordinates.
 */
export function TiltCard3D({
  children,
  className,
  maxTilt = 8,
  glareOpacity = 0.16,
}: TiltCard3DProps) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const springRx = useSpring(rx, { stiffness: 260, damping: 24, mass: 0.6 });
  const springRy = useSpring(ry, { stiffness: 260, damping: 24, mass: 0.6 });
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,${glareOpacity}), transparent 62%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    ry.set((px - 0.5) * maxTilt * 2);
    rx.set((0.5 - py) * maxTilt * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(50);
  };

  return (
    <div className="perspective-1400">
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          rotateX: springRx,
          rotateY: springRy,
          transformStyle: 'preserve-3d',
        }}
        className={cn('relative will-change-transform', className)}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </motion.div>
    </div>
  );
}
