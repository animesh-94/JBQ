import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, Film } from 'lucide-react';
import { AmbientGoldBackdrop } from './AmbientGoldBackdrop';
import {
  ContainerScrollProvider,
  GalleryCol,
  GalleryContainer,
} from '@/components/ui/animated-gallery';
import {
  REELS_COLUMN_1,
  REELS_COLUMN_2,
  REELS_COLUMN_3,
  type InstagramReelPost,
} from '@/data/instagramReels';

interface ScrollRevealStageProps {
  onAnimationComplete: (completed: boolean) => void;
  onInquireLook: (lookTitle: string) => void;
}

function ReelGalleryTile({
  item,
  onInquireLook,
}: {
  item: InstagramReelPost;
  onInquireLook: (lookTitle: string) => void;
}) {
  return (
    <article className="group relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-black transition-colors duration-500 hover:border-[#C9A85C]/45 sm:aspect-[4/4.7]">
      {item.type === 'reel' ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={item.posterUrl}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        >
          <source src={item.mediaUrl} type="video/mp4" />
        </video>
      ) : (
        <img
          src={item.mediaUrl}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      )}

      {/* Subtle cinema gradient — clean at rest, reveals editorial metadata softly on hover */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/15 opacity-75 transition-opacity duration-500 group-hover:opacity-95" />

      {/* Minimal video reel indicator only (no boxy pills) */}
      {item.type === 'reel' && (
        <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 text-[#F5E9C8]/80 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
          <Film className="h-4 w-4" strokeWidth={1.5} />
        </div>
      )}

      {/* Clean bottom editorial caption & hairline inquire trigger */}
      <div className="absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-display text-xs tracking-[0.08em] text-[#F5F1E8] sm:text-sm">
            {item.title}
          </h3>
          <p className="mt-0.5 hidden truncate font-editorial text-xs text-[#CFC5B4]/85 md:block">
            {item.caption}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onInquireLook(`Instagram Look — ${item.title}`)}
          className="shrink-0 border-b border-[#C9A85C]/65 pb-0.5 text-[9px] font-medium tracking-[0.22em] text-[#E7D095] uppercase opacity-0 transition-all duration-300 group-hover:opacity-100 hover:border-[#F5E9C8] hover:text-[#F5E9C8]"
        >
          Inquire
        </button>
      </div>
    </article>
  );
}

export function ScrollRevealStage({
  onAnimationComplete,
  onInquireLook,
}: ScrollRevealStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Natural, unhurried spring damping
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 25,
    mass: 0.4,
  });

  // Navbar sits strictly after the enlargement animation finishes
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const nextCompleted = latest >= 0.94;
      if (nextCompleted !== completedRef.current) {
        completedRef.current = nextCompleted;
        onAnimationComplete(nextCompleted);
      }
    });
    return unsubscribe;
  }, [scrollYProgress, onAnimationComplete]);

  // Phase 1: Pure Black Landing with Transparent JQ Logo
  const logoOpacity = useTransform(smoothProgress, [0, 0.1, 0.17], [1, 0.65, 0]);
  const logoScale = useTransform(smoothProgress, [0, 0.17], [1, 0.9]);
  const logoY = useTransform(smoothProgress, [0, 0.17], ['0vh', '-8vh']);
  const cueOpacity = useTransform(smoothProgress, [0, 0.06], [1, 0]);

  // Phase 2: Official jewelsbyqueenie.com Hero Video behind the Vault heading and rising screen
  const videoBgOpacity = useTransform(smoothProgress, [0.08, 0.22, 0.86, 1], [0, 1, 1, 0.25]);

  // Floating Editorial Heading over Hero Video — clears cleanly before screen reaches top
  const headingOpacity = useTransform(smoothProgress, [0.18, 0.28, 0.5, 0.64], [0, 1, 1, 0]);
  const headingY = useTransform(smoothProgress, [0.18, 0.64], ['4vh', '-12vh']);

  // Phase 3: 3D Pop-Up Screen rises, straightens, enlarges & merges smoothly into full device screen
  const screenOpacity = useTransform(smoothProgress, [0.18, 0.3], [0, 1]);
  const screenY = useTransform(smoothProgress, [0.18, 0.58, 0.94], ['54vh', '6vh', '0vh']);
  const screenRotateX = useTransform(smoothProgress, [0.2, 0.62, 0.88], [22, 5, 0]);
  const screenScale = useTransform(smoothProgress, [0.2, 0.62, 0.94], [0.6, 0.82, 1]);
  const screenRadius = useTransform(smoothProgress, [0.68, 0.94], [26, 0]);
  const bezelOpacity = useTransform(smoothProgress, [0.7, 0.94], [1, 0]);

  // Natural parallax mapping for the 3-column Reels gallery inside the enlarging screen
  const galleryProgress = useTransform(smoothProgress, [0.24, 0.98], [0, 1]);
  const mergedHintOpacity = useTransform(smoothProgress, [0.88, 0.97], [0, 1]);

  const scrollToBoutique = () => {
    const el = document.getElementById('boutique');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-[400vh] w-full bg-black"
      aria-label="Jewels by Queenie Interactive Vault & Instagram Reels Showcase"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* Layer 1: Official jewelsbyqueenie.com Hero Video */}
        <motion.div
          style={{ opacity: videoBgOpacity }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <AmbientGoldBackdrop videoSrc="/videos/hero-bg.mp4" />
        </motion.div>

        {/* Layer 2: Pure Black Landing — Crisp Transparent JQ Logo */}
        <motion.div
          style={{ opacity: logoOpacity, scale: logoScale, y: logoY }}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6"
        >
          <img
            src="/images/jbq-logo.png"
            alt="JQ — Jewels by Queenie"
            fetchPriority="high"
            decoding="sync"
            className="w-[240px] max-w-[74vw] select-none object-contain sm:w-[350px] md:w-[420px]"
          />
          <p className="mt-8 text-center text-[10px] font-light tracking-[0.44em] text-[#C9A85C]/75 uppercase sm:text-[11px]">
            Haute Joaillerie · Mumbai
          </p>
        </motion.div>

        {/* Quiet Scroll Cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-10 z-10 flex flex-col items-center gap-3"
        >
          <span className="text-[9px] font-normal tracking-[0.38em] text-[#E7D095]/65 uppercase">
            Scroll
          </span>
          <div className="relative h-9 w-px overflow-hidden bg-[#C9A85C]/25">
            <motion.div
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1/2 w-full bg-gradient-to-b from-transparent via-[#E7D095] to-transparent"
            />
          </div>
        </motion.div>

        {/* Floating Editorial Heading Over Hero Video */}
        <motion.div
          style={{ opacity: headingOpacity, y: headingY }}
          className="pointer-events-none absolute inset-x-0 top-[9vh] z-20 flex flex-col items-center px-6 text-center"
        >
          <span className="mb-3 text-[10px] font-normal tracking-[0.4em] text-[#E7D095]/90 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-xs">
            Unveil the Craft of Queenie Singh
          </span>
          <h1 className="font-display text-3xl font-normal tracking-[0.14em] text-[#F5F1E8] drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)] sm:text-5xl lg:text-6xl">
            THE SIGNATURE <span className="text-gold-foil">VAULT</span>
          </h1>
        </motion.div>

        {/* Layer 3: 3D Pop-Up Screen Merging Into Device Screen */}
        <div
          className="absolute inset-0 z-20 flex items-center justify-center"
          style={{ perspective: '1400px' }}
        >
          <motion.div
            style={{
              opacity: screenOpacity,
              y: screenY,
              rotateX: screenRotateX,
              scale: screenScale,
              borderRadius: screenRadius,
              transformOrigin: 'center center',
            }}
            className="relative h-screen w-screen overflow-hidden bg-[#050505] will-change-transform"
          >
            {/* Refined Metallic Frame Bezel (dissolves cleanly as it merges into viewport) */}
            <motion.div
              style={{ opacity: bezelOpacity, borderRadius: screenRadius }}
              className="pointer-events-none absolute inset-0 z-30 border-[5px] border-[#1A1713] ring-1 ring-[#C9A85C]/45 sm:border-[8px]"
            />

            {/* Generous top padding (pt-24) so the fixed 74px navbar sits cleanly above content with zero collision */}
            <div className="relative z-10 flex h-full w-full flex-col bg-black px-5 pt-22 pb-6 sm:px-10 sm:pt-24 sm:pb-8 lg:px-14">
              {/* Quiet Editorial Header Inside Screen */}
              <div className="mx-auto mb-5 flex w-full max-w-[1360px] shrink-0 items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <p className="text-[10px] font-normal tracking-[0.34em] text-[#C9A85C]/85 uppercase">
                    @jewelsbyqueenie · Runway &amp; Films
                  </p>
                  <h2 className="mt-1 font-display text-xl tracking-[0.12em] text-[#F5F1E8] sm:text-2xl lg:text-3xl">
                    IN THE <span className="text-gold-foil">SPOTLIGHT</span>
                  </h2>
                </div>

                <a
                  href="https://www.instagram.com/jewelsbyqueenie/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#C9A85C]/50 pb-1 text-[10px] font-medium tracking-[0.24em] text-[#E7D095] uppercase transition-colors hover:border-[#F5E9C8] hover:text-[#F5E9C8]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* 3-Column Parallax Animated Scroll Gallery */}
              <div
                className="relative mx-auto w-full max-w-[1360px] flex-1 overflow-hidden"
                style={{
                  perspective: '1000px',
                  perspectiveOrigin: 'center top',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-black to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-black to-transparent" />

                <ContainerScrollProvider scrollYProgress={galleryProgress}>
                  <GalleryContainer
                    rotateInput={[0, 0.48]}
                    rotateRange={[48, 0]}
                    scaleInput={[0.45, 0.92]}
                    scaleRange={[1.1, 1]}
                    className="grid h-full grid-cols-3 gap-3 sm:gap-5"
                  >
                    <GalleryCol
                      scrollInput={[0.14, 1]}
                      yRange={['-6%', '-30%']}
                      className="gap-3 sm:gap-5"
                    >
                      {REELS_COLUMN_1.map((item) => (
                        <ReelGalleryTile
                          key={item.id}
                          item={item}
                          onInquireLook={onInquireLook}
                        />
                      ))}
                    </GalleryCol>

                    <GalleryCol
                      scrollInput={[0.14, 1]}
                      yRange={['-32%', '-4%']}
                      className="gap-3 sm:gap-5"
                    >
                      {REELS_COLUMN_2.map((item) => (
                        <ReelGalleryTile
                          key={item.id}
                          item={item}
                          onInquireLook={onInquireLook}
                        />
                      ))}
                    </GalleryCol>

                    <GalleryCol
                      scrollInput={[0.14, 1]}
                      yRange={['-8%', '-32%']}
                      className="gap-3 sm:gap-5"
                    >
                      {REELS_COLUMN_3.map((item) => (
                        <ReelGalleryTile
                          key={item.id}
                          item={item}
                          onInquireLook={onInquireLook}
                        />
                      ))}
                    </GalleryCol>
                  </GalleryContainer>
                </ContainerScrollProvider>
              </div>

              {/* Quiet Scroll Bridge */}
              <motion.div
                style={{ opacity: mergedHintOpacity }}
                className="mx-auto mt-4 flex w-full max-w-[1360px] shrink-0 items-center justify-end"
              >
                <button
                  type="button"
                  onClick={scrollToBoutique}
                  className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.28em] text-[#E7D095]/85 uppercase transition-colors hover:text-[#F5E9C8]"
                >
                  <span>Enter The Boutique</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#C9A85C]" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
