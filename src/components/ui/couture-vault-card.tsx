import * as React from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { cn } from '@/utils/cn';

interface CoutureVaultCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  dimmed?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  delay?: number;
}

const TILT_SPRING = { stiffness: 150, damping: 24, mass: 0.85 };

/**
 * Haute-joaillerie 3D perspective presentation card with:
 * - Velvet-dampened spring tilt (rotateX / rotateY)
 * - Cursor-tracking liquid champagne-gold specular border
 * - Subtle diagonal silk glare across obsidian glass
 * - Aceternity-style focus dimming when a sibling house is highlighted
 */
export function CoutureVaultCard({
  children,
  className,
  innerClassName,
  dimmed = false,
  onClick,
  onMouseEnter,
  onMouseLeave,
  delay = 0,
}: CoutureVaultCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = React.useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [7, -7]), TILT_SPRING);
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-7, 7]), TILT_SPRING);

  const borderSpotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(245, 233, 200, 0.72), rgba(201, 168, 92, 0.28) 42%, rgba(231, 208, 149, 0.08) 72%)`;
  const surfaceGlare = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, rgba(245, 233, 200, 0.11), rgba(201, 168, 92, 0.035) 38%, transparent 70%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
  };

  const handleEnter = () => {
    setHovered(true);
    onMouseEnter?.();
  };

  const handleLeave = () => {
    setHovered(false);
    normX.set(0);
    normY.set(0);
    onMouseLeave?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 44, filter: 'blur(12px)' }}
      animate={{
        opacity: dimmed ? 0.46 : 1,
        y: 0,
        scale: dimmed ? 0.98 : 1,
        filter: dimmed ? 'blur(1.5px)' : 'blur(0px)',
      }}
      transition={{
        opacity: { duration: 0.45, delay: hovered || dimmed ? 0 : delay },
        y: { duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        filter: { duration: 0.45, delay: hovered || dimmed ? 0 : delay },
      }}
      style={{ perspective: 1200 }}
      className={cn('relative', className)}
    >
      <motion.div
        ref={cardRef}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={cn(
          'group relative h-full cursor-pointer p-[1px] transition-shadow duration-700',
          hovered
            ? 'shadow-[0_36px_100px_rgba(0,0,0,0.92),0_0_52px_rgba(201,168,92,0.16)]'
            : 'shadow-[0_24px_70px_rgba(0,0,0,0.82)]'
        )}
      >
        {/* Static subtle metallic hairline border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E7D095]/32 via-[#C9A85C]/12 to-[#E7D095]/26"
        />

        {/* Cursor-tracking liquid champagne-gold luminous border */}
        <motion.div
          aria-hidden="true"
          style={{ background: borderSpotlight }}
          className={cn(
            'pointer-events-none absolute inset-0 transition-opacity duration-500',
            hovered ? 'opacity-100' : 'opacity-0'
          )}
        />

        {/* Inner Obsidian Velvet Glass Body */}
        <div
          className={cn(
            'relative flex h-full flex-col justify-between overflow-hidden bg-[#060504]/86 backdrop-blur-2xl',
            innerClassName
          )}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Specular silk glare tracking cursor */}
          <motion.div
            aria-hidden="true"
            style={{ background: surfaceGlare }}
            className={cn(
              'pointer-events-none absolute inset-0 z-10 transition-opacity duration-500',
              hovered ? 'opacity-100' : 'opacity-0'
            )}
          />

          {/* Ultra-fine couture corner filigree brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 left-3.5 z-20 h-3 w-3 border-t border-l border-[#E7D095]/45 transition-all duration-500 group-hover:h-4 group-hover:w-4 group-hover:border-[#F5E9C8]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-3.5 z-20 h-3 w-3 border-t border-r border-[#E7D095]/45 transition-all duration-500 group-hover:h-4 group-hover:w-4 group-hover:border-[#F5E9C8]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 left-3.5 z-20 h-3 w-3 border-b border-l border-[#E7D095]/45 transition-all duration-500 group-hover:h-4 group-hover:w-4 group-hover:border-[#F5E9C8]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 bottom-3.5 z-20 h-3 w-3 border-r border-b border-[#E7D095]/45 transition-all duration-500 group-hover:h-4 group-hover:w-4 group-hover:border-[#F5E9C8]"
          />

          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}
