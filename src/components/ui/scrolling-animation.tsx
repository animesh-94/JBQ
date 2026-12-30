import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import type { ProductCategory } from '@/types/jewelry';
import { cn } from '@/lib/utils';

export interface BoutiqueOrbitItem {
  id: string;
  label: string;
  image: string;
  targetCategory: ProductCategory;
}

const DEFAULT_BOUTIQUE_ITEMS: BoutiqueOrbitItem[] = [
  {
    id: 'orbit-necklaces',
    label: 'Necklaces',
    image: '/images/products/jbq-6174.jpg',
    targetCategory: 'Necklaces',
  },
  {
    id: 'orbit-earrings',
    label: 'Earrings',
    image: '/images/products/jbq-6187.jpg',
    targetCategory: 'Earrings',
  },
  {
    id: 'orbit-cuffs',
    label: 'Cuffs & Bracelets',
    image: '/images/products/jbq-6128.jpg',
    targetCategory: 'Cuffs & Bracelets',
  },
  {
    id: 'orbit-rings',
    label: 'Rings',
    image: '/images/products/jbq-6135.jpg',
    targetCategory: 'Rings',
  },
  {
    id: 'orbit-pendants',
    label: 'Pendants',
    image: '/images/products/jbq-3690.jpg',
    targetCategory: 'Pendants',
  },
  {
    id: 'orbit-watches',
    label: 'Fine Watches',
    image: '/images/products/jbq-5007.jpg',
    targetCategory: 'Bespoke & Men',
  },
  {
    id: 'orbit-cufflinks',
    label: 'Cufflinks',
    image: '/images/products/jbq-6177.jpg',
    targetCategory: 'Bespoke & Men',
  },
  {
    id: 'orbit-fire-ice',
    label: 'Fire & Ice',
    image: '/images/products/jbq-6071.jpg',
    targetCategory: 'Necklaces',
  },
];

interface BoutiqueOrbitalSectionProps {
  items?: BoutiqueOrbitItem[];
  onSelectCategory?: (category: ProductCategory) => void;
}

export function BoutiqueOrbitalSection({
  items = DEFAULT_BOUTIQUE_ITEMS,
  onSelectCategory,
}: BoutiqueOrbitalSectionProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [hoveredItem, setHoveredItem] = useState<BoutiqueOrbitItem | null>(null);
  const [viewport, setViewport] = useState<{ w: number; h: number }>(() =>
    typeof window !== 'undefined'
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 1440, h: 900 }
  );

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.45,
  });

  // Expansive circular layout — maximized image clarity & diameter while respecting navbar clearance
  const navbarHeight = 74;
  const safeHeight = Math.max(400, viewport.h - navbarHeight - 36);
  const safeWidth = Math.max(340, viewport.w - 40);
  const safeDiameter = Math.min(safeHeight, safeWidth, 820);

  // Larger, ultra-clear jewelry images with zero bottom text clutter stealing space
  const cardSize = Math.round(Math.max(78, Math.min(148, safeDiameter * 0.195)));
  const maxRadius = Math.max(122, safeDiameter / 2 - cardSize / 2 - 6);
  const innerHaloSize = Math.round(Math.max(195, Math.min(340, maxRadius * 1.12)));
  const midRingSize = Math.round(maxRadius * 1.68);
  const outerRingSize = Math.round(maxRadius * 2.06);

  const outerRingOpacity = useTransform(smoothProgress, [0.42, 0.78], [0, 1]);
  const outerRingScale = useTransform(smoothProgress, [0.42, 0.84], [0.88, 1]);
  const midRingOpacity = useTransform(smoothProgress, [0.18, 0.54], [0, 1]);
  const midRingScale = useTransform(smoothProgress, [0.18, 0.64], [0.9, 1]);
  const centerOpacity = useTransform(smoothProgress, [0.1, 0.42], [0.75, 1]);

  return (
    <section
      id="boutique"
      ref={sectionRef}
      className="relative h-[240vh] w-full bg-black"
      aria-label="Boutique Collection"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-black pt-[74px]">
        <div
          className="relative flex items-center justify-center"
          style={{ width: `${safeDiameter}px`, height: `${safeDiameter}px` }}
        >
          {/* Outer Fine Dashed Orbit */}
          <motion.div
            style={{
              opacity: outerRingOpacity,
              scale: outerRingScale,
              width: `${outerRingSize}px`,
              height: `${outerRingSize}px`,
            }}
            className="pointer-events-none absolute rounded-full border border-dashed border-[#C9A85C]/20"
          />

          {/* Middle Gold Orbit */}
          <motion.div
            style={{
              opacity: midRingOpacity,
              scale: midRingScale,
              width: `${midRingSize}px`,
              height: `${midRingSize}px`,
            }}
            className="pointer-events-none absolute rounded-full border border-[#C9A85C]/28"
          />

          {/* Inner Gold Halo Core — Pure Minimal Center Text Only */}
          <div
            style={{
              width: `${innerHaloSize}px`,
              height: `${innerHaloSize}px`,
            }}
            className="relative flex items-center justify-center rounded-full p-[1.5px]"
          >
            <div
              className="pointer-events-none absolute inset-0 rounded-full opacity-90"
              style={{
                background:
                  'conic-gradient(from 40deg, #5e4518, #c9a85c, #f5e7be, #8f6f2d, #e7d095, #5e4518)',
              }}
            />

            <motion.div
              style={{ opacity: centerOpacity }}
              className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-black px-6 text-center"
            >
              <AnimatePresence mode="wait">
                {hoveredItem ? (
                  <motion.div
                    key={hoveredItem.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col items-center"
                  >
                    <h2 className="font-display text-xl font-normal tracking-[0.14em] text-gold-foil uppercase sm:text-3xl">
                      {hoveredItem.label}
                    </h2>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default-title"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col items-center"
                  >
                    <h2 className="font-display text-xl leading-snug font-normal tracking-[0.16em] text-[#F5F1E8] uppercase sm:text-3xl">
                      Boutique
                      <span className="mt-1 block text-gold-foil">Collection</span>
                    </h2>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* 8 Large, High-Clarity Orbiting Jewels — No Text Clutter Below */}
          {items.slice(0, 8).map((item, idx) => {
            const baseAngle = (idx * Math.PI) / 4 - Math.PI / 2;
            return (
              <OrbitSatellite
                key={item.id}
                item={item}
                angle={baseAngle}
                maxRadius={maxRadius}
                cardSize={cardSize}
                progress={smoothProgress}
                isHovered={hoveredItem?.id === item.id}
                onHoverStart={() => setHoveredItem(item)}
                onHoverEnd={() =>
                  setHoveredItem((curr) => (curr?.id === item.id ? null : curr))
                }
                onClick={() => onSelectCategory?.(item.targetCategory)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface OrbitSatelliteProps {
  item: BoutiqueOrbitItem;
  angle: number;
  maxRadius: number;
  cardSize: number;
  progress: ReturnType<typeof useSpring>;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onClick: () => void;
}

function OrbitSatellite({
  item,
  angle,
  maxRadius,
  cardSize,
  progress,
  isHovered,
  onHoverStart,
  onHoverEnd,
  onClick,
}: OrbitSatelliteProps) {
  const x = useTransform(progress, (p) => {
    const t = Math.min(Math.max((p - 0.05) / 0.78, 0), 1);
    const eased = 1 - Math.pow(1 - t, 2.2);
    const swirl = angle - (1 - eased) * 0.34;
    return Math.cos(swirl) * eased * maxRadius;
  });

  const y = useTransform(progress, (p) => {
    const t = Math.min(Math.max((p - 0.05) / 0.78, 0), 1);
    const eased = 1 - Math.pow(1 - t, 2.2);
    const swirl = angle - (1 - eased) * 0.34;
    return Math.sin(swirl) * eased * maxRadius;
  });

  const scale = useTransform(progress, [0.04, 0.55, 0.88], [0.42, 0.94, 1]);
  const opacity = useTransform(progress, [0.04, 0.26], [0, 1]);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      style={{ x, y, scale, opacity }}
      whileHover={{ scale: 1.12, zIndex: 40 }}
      whileTap={{ scale: 0.97 }}
      aria-label={`Explore ${item.label}`}
      title={item.label}
      className={cn(
        'group absolute z-20 flex items-center justify-center focus:outline-none',
        isHovered && 'z-40'
      )}
    >
      <div
        style={{ width: `${cardSize}px`, height: `${cardSize}px` }}
        className={cn(
          'relative flex items-center justify-center overflow-hidden rounded-2xl border bg-black p-1 shadow-[0_18px_50px_rgba(0,0,0,0.9)] transition-all duration-300',
          isHovered
            ? 'border-[#E7D095]/85 shadow-[0_0_38px_rgba(201,168,92,0.34)]'
            : 'border-[#C9A85C]/30 hover:border-[#E7D095]/75'
        )}
      >
        <img
          src={item.image}
          alt={item.label}
          loading="lazy"
          decoding="async"
          className="h-full w-full scale-[1.08] object-contain transition-transform duration-500 group-hover:scale-[1.16]"
        />
      </div>
    </motion.button>
  );
}

export const HomePage = BoutiqueOrbitalSection;
export default BoutiqueOrbitalSection;
