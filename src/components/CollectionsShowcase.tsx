import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { JBQ_COLLECTIONS } from '@/data/collections';

interface CollectionsShowcaseProps {
  onSelectCollection: (collectionName: string) => void;
  onInquireCollection: (collectionName: string) => void;
}

const COLLECTION_VISUALS: Record<string, { image: string; accentTag: string }> = {
  'fire-and-ice': {
    image: '/images/products/jbq-6071.jpg',
    accentTag: 'Fancy Yellow & White Ice Diamonds',
  },
  cleopatra: {
    image: '/images/products/jbq-6084.jpg',
    accentTag: 'Sculptural 18kt Brushed Yellow Gold',
  },
  emerald: {
    image: '/images/products/jbq-6187.jpg',
    accentTag: 'Colombian-Hue Emeralds & Baguette Diamonds',
  },
  'red-carpet': {
    image: '/images/products/jbq-6174.jpg',
    accentTag: 'Burmese-Hue Rubies · Spotlight Couture',
  },
  animalia: {
    image: '/images/products/jbq-6128.jpg',
    accentTag: 'Hand-Sculpted Rose Gold & Micro-Pavé',
  },
  festive: {
    image: '/images/reels/reel-08.jpg',
    accentTag: 'Heirloom Bridal Craftsmanship',
  },
};

export function CollectionsShowcase({
  onSelectCollection,
  onInquireCollection,
}: CollectionsShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRef = useRef(0);

  const total = JBQ_COLLECTIONS.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  // Update active chapter index ONLY when crossing a chapter boundary (zero per-frame re-renders)
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const idx = Math.min(total - 1, Math.max(0, Math.floor(latest * total)));
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActiveIndex(idx);
      }
    });
    return unsubscribe;
  }, [scrollYProgress, total]);

  // Live animated vertical line tip riding smoothly from 0% to 100%
  const tipTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const scrollToChapter = (idx: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetScroll = sectionTop + ((idx + 0.12) / total) * scrollable;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const current = JBQ_COLLECTIONS[activeIndex];
  const currentVisual = COLLECTION_VISUALS[current.id] ?? {
    image: '/images/products/jbq-6071.jpg',
    accentTag: current.signatureElements,
  };

  return (
    <section
      id="collections"
      ref={sectionRef}
      style={{ height: `${total * 100}vh` }}
      className="relative w-full border-t border-white/[0.08] bg-black"
      aria-label="Signature Collections Scroll Showcase"
    >
      {/* Full-Viewport Sticky Editorial Stage */}
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden bg-black pt-[74px]">
        {/* Full-Bleed Animated Background Visuals per Collection Chapter */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 z-0"
          >
            {current.id === 'festive' ? (
              <img
                src={currentVisual.image}
                alt={current.name}
                className="h-full w-full object-cover object-top opacity-65"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-end bg-black pr-0 sm:pr-[8vw]">
                <img
                  src={currentVisual.image}
                  alt={current.name}
                  className="h-[78vh] max-h-[760px] w-auto object-contain opacity-90 sm:h-[84vh]"
                />
              </div>
            )}

            {/* Editorial dark scrim ensuring effortless readability on left while jewelry glows on right */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.72) 42%, rgba(0,0,0,0.18) 76%, rgba(0,0,0,0.5) 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 76%, rgba(0,0,0,0.85) 100%)',
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Foreground Grid: Animated Vertical Scroll Line + Active Chapter Story */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 sm:px-12 lg:grid-cols-12 lg:px-16">
          {/* Left Column: Continuous Animated Vertical Progress Line + Chapter Markers */}
          <div className="hidden lg:col-span-4 lg:flex lg:items-center">
            <div className="relative flex flex-col justify-between py-2 pl-8" style={{ height: '410px' }}>
              {/* Base Dim Vertical Track */}
              <div className="absolute top-2 bottom-2 left-0 w-px bg-white/15" />

              {/* Animated Molten-Gold Progress Line Growing Through All Chapters */}
              <motion.div
                style={{ scaleY: smoothProgress }}
                className="absolute top-2 bottom-2 left-0 w-[2px] origin-top bg-gradient-to-b from-[#8F6F2D] via-[#E7D095] to-[#F5E9C8] shadow-[0_0_16px_rgba(231,208,149,0.75)]"
              />

              {/* Live Glowing Diamond Indicator Riding the Tip of the Line */}
              <motion.div
                style={{ top: tipTop }}
                className="pointer-events-none absolute -left-[4px] h-[10px] w-[10px] -translate-y-1/2 rotate-45 bg-[#F5E9C8] shadow-[0_0_18px_rgba(245,233,200,0.95)]"
              />

              {/* Interactive Chapter Markers Along the Animated Line */}
              {JBQ_COLLECTIONS.map((col, idx) => {
                const isActive = idx === activeIndex;
                const isPassed = idx < activeIndex;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => scrollToChapter(idx)}
                    className="group relative flex items-center gap-4 text-left focus:outline-none"
                  >
                    <span
                      className={`absolute -left-[34px] h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'scale-125 bg-[#F5E9C8]'
                          : isPassed
                            ? 'bg-[#C9A85C]'
                            : 'bg-white/25 group-hover:bg-[#C9A85C]/70'
                      }`}
                    />
                    <span
                      className={`font-mono text-[10px] tracking-[0.22em] transition-colors duration-300 ${
                        isActive ? 'text-[#E7D095]' : 'text-[#A39A8B]/50 group-hover:text-[#C9A85C]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-xs tracking-[0.22em] uppercase transition-all duration-300 ${
                        isActive
                          ? 'translate-x-1 text-[#F5F1E8]'
                          : isPassed
                            ? 'text-[#C9A85C]/70 group-hover:text-[#E7D095]'
                            : 'text-[#A39A8B]/45 group-hover:text-[#E7D095]/80'
                      }`}
                    >
                      {col.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center/Right Editorial Content for Active Collection */}
          <div className="lg:col-span-7">
            {/* Mobile Horizontal Animated Progress Line */}
            <div className="mb-8 lg:hidden">
              <div className="mb-2 flex items-center justify-between text-[10px] tracking-[0.26em] text-[#C9A85C] uppercase">
                <span>0{activeIndex + 1} / 0{total}</span>
                <span>{current.name}</span>
              </div>
              <div className="relative h-px w-full bg-white/15">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="h-[2px] origin-left bg-gradient-to-r from-[#8F6F2D] via-[#E7D095] to-[#F5E9C8]"
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl"
              >
                <p className="mb-3 text-[10px] font-medium tracking-[0.4em] text-[#C9A85C] uppercase">
                  0{activeIndex + 1} · {current.subtitle}
                </p>

                <h2 className="font-display text-4xl leading-tight font-normal tracking-[0.12em] text-[#F5F1E8] sm:text-5xl lg:text-6xl">
                  <span className="text-gold-foil">{current.name.toUpperCase()}</span>
                </h2>

                <p className="mt-5 font-editorial text-xl leading-relaxed text-[#D8CFC0] sm:text-2xl">
                  {current.description}
                </p>

                <p className="mt-5 text-[10px] font-medium tracking-[0.28em] text-[#C9A85C]/85 uppercase">
                  {currentVisual.accentTag}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-7">
                  <button
                    type="button"
                    onClick={() => onSelectCollection(current.name)}
                    className="inline-flex items-center gap-2.5 border border-[#C9A85C] bg-[#C9A85C] px-7 py-3.5 text-[10px] font-semibold tracking-[0.26em] text-black uppercase transition-colors hover:bg-[#E7D095]"
                  >
                    <span>View Creations</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onInquireCollection(current.name)}
                    className="border-b border-[#E7D095]/60 pb-1 text-[10px] font-medium tracking-[0.28em] text-[#F5E9C8] uppercase transition-colors hover:border-[#C9A85C] hover:text-[#C9A85C]"
                  >
                    Raise Private Inquiry
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
