import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { JBQ_PRODUCTS } from '@/data/products';
import type { JewelryProduct } from '@/types/jewelry';

interface ViralReelItem {
  id: string;
  views: string;
  kind: 'video' | 'image';
  mediaUrl: string;
  posterUrl?: string;
  overlayCaption: string;
  featuredProductId: string;
  instagramUrl: string;
}

const VIRAL_REELS: ViralReelItem[] = [
  {
    id: 'viral-01',
    views: '142K',
    kind: 'video',
    mediaUrl: '/videos/reel-campaign.mp4',
    posterUrl: '/images/reels/reel-01.jpg',
    overlayCaption: 'Haute Joaillerie Film',
    featuredProductId: 'jbq-6174',
    instagramUrl: 'https://www.instagram.com/jewelsbyqueenie/',
  },
  {
    id: 'viral-02',
    views: '218K',
    kind: 'video',
    mediaUrl: '/videos/reel-sushmita.mp4',
    posterUrl: '/images/celebs/celeb-14.jpg',
    overlayCaption: 'Sushmita Sen in Vasuki',
    featuredProductId: 'jbq-6071',
    instagramUrl: 'https://www.instagram.com/jewelsbyqueenie/',
  },
  {
    id: 'viral-03',
    views: '96K',
    kind: 'image',
    mediaUrl: '/images/celebs/collab-hero.jpg',
    overlayCaption: 'Emerald Couture Close-Up',
    featuredProductId: 'jbq-6187',
    instagramUrl: 'https://www.instagram.com/p/DWBp1N7DHiO/?img_index=1',
  },
  {
    id: 'viral-04',
    views: '84K',
    kind: 'video',
    mediaUrl: '/videos/hero-bg.mp4',
    posterUrl: '/images/reels/reel-08.jpg',
    overlayCaption: 'Inside The Mumbai Vault',
    featuredProductId: 'jbq-6128',
    instagramUrl: 'https://www.instagram.com/jewelsbyqueenie/',
  },
  {
    id: 'viral-05',
    views: '115K',
    kind: 'image',
    mediaUrl: '/images/reels/reel-01.jpg',
    overlayCaption: 'Crimson Runway Moment',
    featuredProductId: 'jbq-6147',
    instagramUrl: 'https://www.instagram.com/jewelsbyqueenie/',
  },
  {
    id: 'viral-06',
    views: '73K',
    kind: 'image',
    mediaUrl: '/images/reels/reel-04.jpg',
    overlayCaption: 'Layered Diamond Cascade',
    featuredProductId: 'jbq-5007',
    instagramUrl: 'https://www.instagram.com/jewelsbyqueenie/',
  },
  {
    id: 'viral-07',
    views: '68K',
    kind: 'image',
    mediaUrl: '/images/reels/reel-08.jpg',
    overlayCaption: 'Bridal Heritage Showcase',
    featuredProductId: 'jbq-6103',
    instagramUrl: 'https://www.instagram.com/jewelsbyqueenie/',
  },
];

const PRODUCT_MAP = new Map<string, JewelryProduct>(JBQ_PRODUCTS.map((p) => [p.id, p]));

interface ViralReelsSectionProps {
  onInspectProduct: (product: JewelryProduct) => void;
  onInquireProduct: (product: JewelryProduct) => void;
}

export function ViralReelsSection({
  onInspectProduct,
  onInquireProduct,
}: ViralReelsSectionProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeReel, setActiveReel] = useState<ViralReelItem | null>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (!activeReel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeReel]);

  const scrollRail = (direction: 'left' | 'right') => {
    const rail = railRef.current;
    if (!rail) return;
    const amount = Math.round(rail.clientWidth * 0.72);
    rail.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  const activeProduct = activeReel ? PRODUCT_MAP.get(activeReel.featuredProductId) : undefined;

  return (
    <section
      id="viral-reels"
      className="cv-auto relative border-t border-white/[0.08] bg-black py-24 sm:py-32"
      aria-label="Jewels by Queenie Viral Reels"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Centered Classic Editorial Heading (inspired by BiE's clean centered hierarchy, styled in JQ Black & Gold) */}
        <div className="mb-14 text-center sm:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65 }}
            className="mb-3 text-[10px] font-medium tracking-[0.42em] text-[#C9A85C] uppercase"
          >
            @jewelsbyqueenie · Viral Reels
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.06 }}
            className="font-display text-3xl font-normal tracking-[0.12em] text-[#F5F1E8] sm:text-4xl lg:text-5xl"
          >
            JQ&apos;S JOURNEY <span className="text-gold-foil">IN MOTION</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.14 }}
            className="mt-3 font-editorial text-xl tracking-wide text-[#C2B8A7] sm:text-2xl"
          >
            Most-Watched Creations &amp; Runway Reels
          </motion.p>
        </div>

        {/* Horizontal 9:16 Reel Strip with Left/Right Carousel Controls */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scrollRail('left')}
            aria-label="Scroll reels left"
            className="absolute top-[40%] -left-3 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A85C]/45 bg-black/85 text-[#E7D095] backdrop-blur-md transition-all duration-300 hover:border-[#C9A85C] hover:bg-[#C9A85C] hover:text-black md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scrollRail('right')}
            aria-label="Scroll reels right"
            className="absolute top-[40%] -right-3 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A85C]/45 bg-black/85 text-[#E7D095] backdrop-blur-md transition-all duration-300 hover:border-[#C9A85C] hover:bg-[#C9A85C] hover:text-black md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Scrollable 9:16 Reel Cards */}
          <div
            ref={railRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:gap-6"
          >
            {VIRAL_REELS.map((reel, idx) => {
              const linkedProduct = PRODUCT_MAP.get(reel.featuredProductId);
              return (
                <motion.div
                  key={reel.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: Math.min(idx * 0.06, 0.3) }}
                  className="w-[74vw] shrink-0 snap-start sm:w-[250px] lg:w-[262px]"
                >
                  {/* 9:16 Vertical Reel Frame */}
                  <div
                    onClick={() => {
                      setMuted(true);
                      setActiveReel(reel);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setMuted(true);
                        setActiveReel(reel);
                      }
                    }}
                    className="group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl border border-white/[0.1] bg-[#090807] transition-all duration-500 hover:border-[#C9A85C]/65 hover:shadow-[0_18px_50px_rgba(201,168,92,0.14)]"
                  >
                    {reel.kind === 'video' ? (
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        poster={reel.posterUrl}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      >
                        <source src={reel.mediaUrl} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={reel.mediaUrl}
                        alt={reel.overlayCaption}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}

                    {/* Subtle cinema gradient */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />

                    {/* Top-left View Counter (matching BiE's crisp view indicator in JQ obsidian & gold) */}
                    <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-medium tracking-wider text-[#F5E9C8] backdrop-blur-md">
                      <Eye className="h-3 w-3 text-[#C9A85C]" strokeWidth={1.8} />
                      <span>{reel.views}</span>
                    </div>

                    {/* Top-right subtle JQ watermark */}
                    <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 font-display text-[11px] tracking-[0.22em] text-[#E7D095]/85 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                      JQ
                    </div>

                    {/* Center Play Cue on Hover */}
                    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A85C]/70 bg-black/65 text-[#F5E9C8] backdrop-blur-md">
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </div>
                    </div>

                    {/* Bottom Reel Caption */}
                    <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10">
                      <p className="font-display text-xs tracking-[0.1em] text-[#F5F1E8] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                        {reel.overlayCaption}
                      </p>
                    </div>
                  </div>

                  {/* Linked Piece Footer Below Reel (Non-E-Commerce Private Inquiry) */}
                  {linkedProduct && (
                    <div className="mt-3.5 flex items-start justify-between gap-3 px-0.5">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(linkedProduct)}
                        className="min-w-0 text-left focus:outline-none"
                      >
                        <h3 className="truncate font-display text-xs tracking-[0.06em] text-[#F5F1E8] transition-colors hover:text-[#E7D095]">
                          {linkedProduct.name}
                        </h3>
                        <p className="mt-0.5 text-[10px] tracking-[0.16em] text-[#C9A85C]/85 uppercase">
                          Price on Request
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onInquireProduct(linkedProduct)}
                        className="shrink-0 border-b border-[#C9A85C]/55 pb-0.5 text-[10px] font-medium tracking-[0.2em] text-[#E7D095] uppercase transition-colors hover:border-[#F5E9C8] hover:text-[#F5E9C8]"
                      >
                        Inquire
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Height Vertical Reel Lightbox Player */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/90 p-4 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-label={activeReel.overlayCaption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[86vh] max-h-[780px] w-full max-w-[430px] flex-col overflow-hidden rounded-2xl border border-[#C9A85C]/40 bg-black shadow-[0_30px_100px_rgba(0,0,0,0.95)]"
            >
              {/* Top Controls */}
              <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-[10px] font-medium tracking-wider text-[#F5E9C8] backdrop-blur-md">
                  <Eye className="h-3 w-3 text-[#C9A85C]" />
                  <span>{activeReel.views}</span>
                </div>

                <div className="flex items-center gap-2">
                  {activeReel.kind === 'video' && (
                    <button
                      type="button"
                      onClick={() => setMuted((m) => !m)}
                      aria-label={muted ? 'Unmute reel' : 'Mute reel'}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A85C]/35 bg-black/70 text-[#E7D095] backdrop-blur-md hover:border-[#C9A85C]"
                    >
                      {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveReel(null)}
                    aria-label="Close reel"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A85C]/35 bg-black/70 text-[#E7D095] backdrop-blur-md hover:border-[#C9A85C]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Reel Media */}
              <div className="relative flex-1 overflow-hidden bg-black">
                {activeReel.kind === 'video' ? (
                  <video
                    key={activeReel.id}
                    autoPlay
                    muted={muted}
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  >
                    <source src={activeReel.mediaUrl} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={activeReel.mediaUrl}
                    alt={activeReel.overlayCaption}
                    className="h-full w-full object-cover object-top"
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/70 to-transparent" />
              </div>

              {/* Bottom Featured Creation Bar */}
              <div className="relative z-20 border-t border-[#C9A85C]/20 bg-black p-4">
                {activeProduct && (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={activeProduct.image}
                        alt={activeProduct.name}
                        className="h-12 w-12 shrink-0 rounded-lg border border-white/10 bg-black object-contain p-1"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-display text-xs tracking-[0.06em] text-[#F5F1E8]">
                          {activeProduct.name}
                        </p>
                        <p className="text-[10px] tracking-[0.16em] text-[#C9A85C] uppercase">
                          Ref. {activeProduct.referenceCode}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveReel(null);
                        onInquireProduct(activeProduct);
                      }}
                      className="shrink-0 border border-[#C9A85C] bg-[#C9A85C] px-4 py-2 text-[10px] font-semibold tracking-[0.22em] text-black uppercase hover:bg-[#E7D095]"
                    >
                      Inquire
                    </button>
                  </div>
                )}

                <a
                  href={activeReel.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[10px] tracking-[0.24em] text-[#A39A8B] uppercase transition-colors hover:text-[#E7D095]"
                >
                  <span>View on @jewelsbyqueenie</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
