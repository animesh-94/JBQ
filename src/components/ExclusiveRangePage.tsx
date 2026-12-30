import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import type { JewelryProduct } from '@/types/jewelry';
import { JBQ_PRODUCTS } from '@/data/products';
import { CoutureVaultCard } from '@/components/ui/couture-vault-card';
import { cn } from '@/utils/cn';

type HouseId = 'fine-jewellery' | 'fine-watches' | 'tiara';

interface ExclusiveHouse {
  id: HouseId;
  shortLabel: string;
  name: string;
  subtitle: string;
  manifesto: string;
  heroImage: string;
  heroRef: string;
  pillars: { label: string; value: string }[];
  productIds: string[];
}

const EXCLUSIVE_HOUSES: ExclusiveHouse[] = [
  {
    id: 'fine-jewellery',
    shortLabel: 'Jewellery',
    name: 'Queenie Fine Jewellery',
    subtitle: 'Haute Joaillerie',
    manifesto:
      'One-of-a-kind high jewellery crafted in 18kt gold with Burmese-hue rubies, Colombian emeralds, and architectural diamonds — uniting royal Indian splendour with sleek red-carpet modernity.',
    heroImage: '/images/products/jbq-6174.jpg',
    heroRef: 'J-1827',
    pillars: [
      { label: 'Atelier', value: 'Hand-Finished 18kt Gold' },
      { label: 'Provenance', value: 'Rare Emeralds & Rubies' },
      { label: 'Viewing', value: 'Private Salon Only' },
    ],
    productIds: ['jbq-6174', 'jbq-6071', 'jbq-6187', 'jbq-6128', 'jbq-6147', 'jbq-6092'],
  },
  {
    id: 'fine-watches',
    shortLabel: 'Watches',
    name: 'Queenie Fine Watches',
    subtitle: 'Jeweled Timepieces',
    manifesto:
      'Handcrafted luxury timepieces lavishly set in baguette and brilliant-cut diamonds, rubies, and precious gemstones — conceived not merely as instruments of time, but as heirloom couture worn every day.',
    heroImage: '/images/products/jbq-5007.jpg',
    heroRef: 'J-1256',
    pillars: [
      { label: 'Architecture', value: 'Baguette-Paved Cases' },
      { label: 'Debut', value: 'Baselworld Showcase' },
      { label: 'Acquisition', value: 'Bespoke Order' },
    ],
    productIds: ['jbq-5007', 'jbq-5006'],
  },
  {
    id: 'tiara',
    shortLabel: 'Tiara',
    name: 'Tiara',
    subtitle: 'Men’s Bespoke Couture',
    manifesto:
      'Created by Tiara Dhody for the discerning modern gentleman — vintage-inspired statement cufflinks, bespoke gold kurta buttons, brooches, pocket ornaments, bracelets, and talismanic pendants.',
    heroImage: '/images/products/jbq-6177.jpg',
    heroRef: 'T-222',
    pillars: [
      { label: 'Signature', value: 'Cufflinks & Kurta Studs' },
      { label: 'Aesthetic', value: 'Vintage Modernity' },
      { label: 'Personalisation', value: 'Bespoke Monogram' },
    ],
    productIds: ['jbq-6177', 'jbq-6130', 'jbq-6084', 'jbq-3690', 'jbq-6096', 'jbq-3691'],
  },
];

const PRODUCT_BY_ID = new Map<string, JewelryProduct>(JBQ_PRODUCTS.map((p) => [p.id, p]));

interface ExclusiveRangePageProps {
  onBackHome: () => void;
  onInspectProduct: (product: JewelryProduct) => void;
  onInquireHouse: (topic: string) => void;
  onInquireProduct: (product: JewelryProduct) => void;
}

export function ExclusiveRangePage({
  onBackHome,
  onInspectProduct,
  onInquireHouse,
  onInquireProduct,
}: ExclusiveRangePageProps) {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [selectedHouseId, setSelectedHouseId] = useState<HouseId | null>(null);
  const [hoveredHouseId, setHoveredHouseId] = useState<HouseId | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number>(0);

  const fadeVolume = useCallback(
    (targetVol: number, durationMs = 1200, pauseWhenZero = false) => {
      cancelAnimationFrame(fadeRafRef.current);
      const audio = audioRef.current;
      if (!audio) return;

      const startVol = audio.volume;
      const startTime = performance.now();

      const step = (now: number) => {
        const rawT = Math.min(1, (now - startTime) / durationMs);
        // Smooth musical outro curve when fading out, gentle bloom when fading in
        const eased =
          targetVol < startVol
            ? 1 - Math.pow(1 - rawT, 2.4)
            : 1 - Math.pow(1 - rawT, 2);

        const nextVol = startVol + (targetVol - startVol) * eased;
        audio.volume = Math.max(0, Math.min(1, nextVol));

        if (rawT < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          audio.volume = targetVol;
          if (pauseWhenZero && targetVol === 0) {
            audio.pause();
          }
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    []
  );

  // Theatrical entrance & Western grand cinema orchestral score on main Exclusive page only
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    const curtainTimer = window.setTimeout(() => {
      setCurtainOpen(true);
    }, 320);

    const audio = new Audio('/audio/exclusive-couture.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audioRef.current = audio;

    audio
      .play()
      .then(() => {
        setAudioBlocked(false);
        fadeVolume(0.38, 1500, false);
      })
      .catch(() => {
        setAudioBlocked(true);
      });

    return () => {
      window.clearTimeout(curtainTimer);
      cancelAnimationFrame(fadeRafRef.current);
      audio.pause();
      audio.src = '';
    };
  }, [fadeVolume]);

  // Unlock audio automatically on first interaction ONLY while on the main Exclusive overview page
  useEffect(() => {
    if (!audioBlocked || selectedHouseId !== null) return;
    const unlock = () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio
        .play()
        .then(() => {
          setAudioBlocked(false);
          setIsMuted(false);
          fadeVolume(0.38, 1400, false);
        })
        .catch(() => undefined);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, [audioBlocked, selectedHouseId, fadeVolume]);

  // Gradually outro-fade and stop music when exploring any specific range; smoothly resume on main Exclusive page
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (selectedHouseId !== null) {
      // Gradual cinematic outro (~2.4s) then pause
      fadeVolume(0, 2400, true);
      return;
    }

    if (audioBlocked) return;

    if (isMuted) {
      fadeVolume(0, 700, true);
    } else {
      audio
        .play()
        .then(() => {
          fadeVolume(0.38, 1400, false);
        })
        .catch(() => undefined);
    }
  }, [selectedHouseId, isMuted, audioBlocked, fadeVolume]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedHouseId) {
          setSelectedHouseId(null);
        } else {
          fadeVolume(0, 600, true);
          window.setTimeout(onBackHome, 220);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedHouseId, onBackHome, fadeVolume]);

  const handleOpenHouse = (house: ExclusiveHouse) => {
    setSelectedHouseId(house.id);
    setHoveredHouseId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLeavePage = () => {
    fadeVolume(0, 500, true);
    window.setTimeout(() => {
      onBackHome();
    }, 220);
  };

  const handleToggleAmbientMute = () => {
    if (selectedHouseId !== null) return;
    const audio = audioRef.current;
    if (audioBlocked && audio) {
      audio
        .play()
        .then(() => {
          setAudioBlocked(false);
          setIsMuted(false);
          fadeVolume(0.38, 1400, false);
        })
        .catch(() => undefined);
      return;
    }
    setIsMuted((prev) => !prev);
  };

  const activeHouse = useMemo(
    () => EXCLUSIVE_HOUSES.find((h) => h.id === selectedHouseId) ?? null,
    [selectedHouseId]
  );

  const activeHouseProducts = useMemo(() => {
    if (!activeHouse) return [];
    return activeHouse.productIds
      .map((id) => PRODUCT_BY_ID.get(id))
      .filter((p): p is JewelryProduct => Boolean(p));
  }, [activeHouse]);

  return (
    <div
      onMouseMove={(e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        setPointer({ x: nx, y: ny });
      }}
      className="relative min-h-screen overflow-x-hidden bg-black text-[#F5F1E8]"
    >
      {/* LAYER 1: Live Indo-Western Golden Mandala & Art Deco Tunnel Video */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
        <video
          src="/videos/exclusive-indo-western.mp4"
          autoPlay
          loop
          muted
          playsInline
          className={cn(
            'h-full w-full object-cover transition-all duration-1000 ease-out',
            selectedHouseId
              ? 'scale-[1.08] opacity-32 saturate-[0.95]'
              : hoveredHouseId
                ? 'scale-[1.05] opacity-48 saturate-[1.08]'
                : 'scale-[1.02] opacity-56 saturate-[1.04]'
          )}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 62% at 50% 42%, rgba(0,0,0,0.26) 0%, rgba(0,0,0,0.8) 66%, rgba(0,0,0,0.97) 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/92 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/75 to-transparent" />
      </div>

      {/* LAYER 2: Architectural East × West Hairline Gold Filigree Geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] flex items-center justify-center overflow-hidden"
      >
        {/* Western Art Deco Horology Outer Ring */}
        <motion.svg
          viewBox="0 0 800 800"
          animate={{
            rotate: -360,
            x: pointer.x * -14,
            y: pointer.y * -10,
          }}
          transition={{
            rotate: { duration: 150, repeat: Infinity, ease: 'linear' },
            x: { type: 'spring', stiffness: 42, damping: 24 },
            y: { type: 'spring', stiffness: 42, damping: 24 },
          }}
          className="h-[min(112vw,980px)] w-[min(112vw,980px)] opacity-[0.15]"
        >
          <circle
            cx="400"
            cy="400"
            r="380"
            fill="none"
            stroke="#E7D095"
            strokeWidth="0.65"
            strokeDasharray="2 12"
          />
          <circle cx="400" cy="400" r="342" fill="none" stroke="#C9A85C" strokeWidth="0.45" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="400"
              y1="42"
              x2="400"
              y2="62"
              stroke="#F5E9C8"
              strokeWidth="1.1"
              transform={`rotate(${i * 30} 400 400)`}
            />
          ))}
        </motion.svg>

        {/* Indian Royal Lotus Filigree Inner Ring */}
        <motion.svg
          viewBox="0 0 600 600"
          animate={{
            rotate: 360,
            x: pointer.x * 16,
            y: pointer.y * 12,
          }}
          transition={{
            rotate: { duration: 120, repeat: Infinity, ease: 'linear' },
            x: { type: 'spring', stiffness: 42, damping: 24 },
            y: { type: 'spring', stiffness: 42, damping: 24 },
          }}
          className="absolute h-[min(78vw,660px)] w-[min(78vw,660px)] opacity-[0.17]"
        >
          <circle cx="300" cy="300" r="246" fill="none" stroke="#E7D095" strokeWidth="0.55" />
          {Array.from({ length: 16 }).map((_, i) => (
            <path
              key={i}
              d="M300 54 Q322 148 300 220 Q278 148 300 54 Z"
              fill="none"
              stroke="#E7D095"
              strokeWidth="0.6"
              transform={`rotate(${i * 22.5} 300 300)`}
            />
          ))}
        </motion.svg>
      </div>

      {/* LAYER 3: Split Velvet-Gold Opening Curtains */}
      <AnimatePresence>
        {!curtainOpen && (
          <>
            <motion.div
              key="curtain-left"
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 1.25, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-y-0 left-0 z-50 flex w-1/2 items-center justify-end border-r border-[#E7D095]/40 bg-black pr-6 sm:pr-10"
            >
              <span className="font-atelier text-sm tracking-[0.38em] text-[#C9A85C] uppercase sm:text-base">
                East Heritage
              </span>
            </motion.div>
            <motion.div
              key="curtain-right"
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 1.25, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-1/2 items-center justify-start border-l border-[#E7D095]/40 bg-black pl-6 sm:pl-10"
            >
              <span className="font-atelier text-sm tracking-[0.38em] text-[#E7D095] uppercase sm:text-base">
                West Couture
              </span>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* LAYER 4: Ultra-Refined Floating Haute-Couture Maison Navbar (Zero Audio Toggles) */}
      <div className="sticky top-0 z-30 px-4 pt-4 sm:px-8 sm:pt-5">
        <header className="mx-auto max-w-[1360px] border border-[#E7D095]/18 bg-[#050403]/68 shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
          <div className="relative flex h-[78px] items-center justify-between px-5 sm:px-9">
            {/* Subtle top gold center shimmer hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#E7D095]/55 to-transparent"
            />

            {/* Left: Minimal Return Link */}
            <button
              type="button"
              onClick={() => {
                if (selectedHouseId) {
                  setSelectedHouseId(null);
                } else {
                  handleLeavePage();
                }
              }}
              className="group inline-flex items-center gap-3 font-luxe-sans text-[10px] tracking-[0.32em] text-[#E7D095]/85 uppercase transition-colors hover:text-[#F5E9C8]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 text-[#C9A85C] transition-transform duration-300 group-hover:-translate-x-1"
                strokeWidth={1.4}
              />
              <span>{selectedHouseId ? 'Exclusive Range' : 'Maison'}</span>
            </button>

            {/* Center: Floating JQ Crest */}
            <button
              type="button"
              onClick={() => {
                if (selectedHouseId) {
                  setSelectedHouseId(null);
                } else {
                  handleLeavePage();
                }
              }}
              className="absolute left-1/2 -translate-x-1/2 focus:outline-none"
              aria-label="Jewels by Queenie"
            >
              <img
                src="/images/jbq-logo.png"
                alt="Jewels by Queenie"
                className="h-11 w-auto object-contain sm:h-[52px] lg:h-14"
              />
            </button>

            {/* Right: House Quick-Index + Bespoke Link */}
            <nav
              aria-label="Exclusive Houses"
              className="hidden items-center gap-7 lg:flex"
            >
              {EXCLUSIVE_HOUSES.map((house) => {
                const active = selectedHouseId === house.id;
                return (
                  <button
                    key={house.id}
                    type="button"
                    onClick={() => handleOpenHouse(house)}
                    className={cn(
                      'relative py-1.5 font-luxe-sans text-[10px] tracking-[0.28em] uppercase transition-colors duration-300 focus:outline-none',
                      active
                        ? 'text-[#F5E9C8]'
                        : 'text-[#B5AB99] hover:text-[#E7D095]'
                    )}
                  >
                    <span>{house.shortLabel}</span>
                    {active && (
                      <motion.span
                        layoutId="exclusive-nav-line"
                        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#E7D095] to-transparent"
                      />
                    )}
                  </button>
                );
              })}

              <span aria-hidden="true" className="h-3.5 w-px bg-[#E7D095]/20" />

              <button
                type="button"
                onClick={() =>
                  onInquireHouse(
                    activeHouse
                      ? `${activeHouse.name} — Private Bespoke Commission`
                      : 'Exclusive Range — Private Atelier Appointment'
                  )
                }
                className="group inline-flex items-center gap-1.5 border-b border-[#C9A85C]/55 pb-0.5 font-luxe-sans text-[10px] tracking-[0.28em] text-[#E7D095] uppercase transition-colors hover:border-[#F5E9C8] hover:text-[#F5E9C8]"
              >
                <span>Bespoke</span>
                <ArrowUpRight
                  className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </button>
            </nav>

            {/* Mobile right single Bespoke link */}
            <button
              type="button"
              onClick={() =>
                onInquireHouse('Exclusive Range — Private Atelier Appointment')
              }
              className="inline-flex items-center gap-1 font-luxe-sans text-[10px] tracking-[0.26em] text-[#E7D095] uppercase lg:hidden"
            >
              <span>Bespoke</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
        </header>
      </div>

      {/* LAYER 5: Main Interactive Stage */}
      <main className="relative z-10 mx-auto max-w-[1360px] px-5 pt-12 pb-24 sm:px-9 lg:pt-16">
        <AnimatePresence mode="wait">
          {!activeHouse ? (
            /* OVERVIEW: THREE MONUMENTAL COUTURE PAVILIONS */
            <motion.section
              key="houses-overview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5 }}
            >
              {/* Vogue / Place Vendôme Editorial Title */}
              <div className="mx-auto max-w-3xl text-center">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.45 }}
                  className="font-luxe-sans text-[10px] tracking-[0.46em] text-[#C9A85C] uppercase"
                >
                  East Heritage · West Couture
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 22, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.95, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 font-atelier text-5xl font-normal tracking-[0.14em] text-gold-foil uppercase sm:text-6xl lg:text-[74px] lg:leading-[1.04]"
                >
                  Exclusive Range
                </motion.h1>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.95, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="mx-auto mt-6 flex items-center justify-center gap-3"
                >
                  <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#E7D095]/75" />
                  <span className="h-1.5 w-1.5 rotate-45 border border-[#E7D095]/85" />
                  <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#E7D095]/75" />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.95 }}
                  className="mt-5 font-couture text-lg italic tracking-[0.02em] text-[#DFD5C5] sm:text-2xl"
                >
                  Three sovereign houses sculpted where imperial artistry meets Parisian restraint.
                </motion.p>
              </div>

              {/* Three 3D Specular Couture Vault Cards */}
              <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-9">
                {EXCLUSIVE_HOUSES.map((house, idx) => {
                  const isDimmed = hoveredHouseId !== null && hoveredHouseId !== house.id;

                  return (
                    <CoutureVaultCard
                      key={house.id}
                      delay={0.85 + idx * 0.16}
                      dimmed={isDimmed}
                      onMouseEnter={() => setHoveredHouseId(house.id)}
                      onMouseLeave={() => setHoveredHouseId(null)}
                      onClick={() => handleOpenHouse(house)}
                      innerClassName="px-7 py-9 sm:px-9 sm:py-11"
                    >
                      {/* 3D Z-Depth Floating Jewel Inside Mughal-Deco Arch Pedestal */}
                      <div
                        className="relative z-20 mb-9 flex items-center justify-center pt-2"
                        style={{ transform: 'translateZ(42px)' }}
                      >
                        <div className="relative flex h-64 w-56 items-center justify-center overflow-hidden rounded-t-[136px] border border-[#E7D095]/28 bg-black p-6 shadow-[0_24px_50px_rgba(0,0,0,0.92)] transition-all duration-700 group-hover:border-[#E7D095]/70 group-hover:shadow-[0_28px_70px_rgba(0,0,0,0.95),inset_0_0_42px_rgba(231,208,149,0.12)]">
                          <div className="pointer-events-none absolute inset-2 rounded-t-[128px] border border-[#C9A85C]/18 transition-colors duration-500 group-hover:border-[#E7D095]/38" />
                          <img
                            src={house.heroImage}
                            alt={house.name}
                            className="relative z-10 max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-110"
                          />
                        </div>
                      </div>

                      {/* Pure Couture Typography (Minimal & High-Fashion) */}
                      <div
                        className="relative z-20 text-center"
                        style={{ transform: 'translateZ(26px)' }}
                      >
                        <h2 className="font-atelier text-2xl tracking-[0.11em] text-[#F7F3EB] uppercase transition-colors duration-300 group-hover:text-[#F5E9C8] sm:text-[27px]">
                          {house.name}
                        </h2>
                        <p className="mt-2 font-couture text-lg italic text-[#E7D095]/92">
                          {house.subtitle}
                        </p>
                      </div>

                      {/* Hairline Gold Divider + Quiet Luxury Actions */}
                      <div
                        className="relative z-20 mt-9 border-t border-[#E7D095]/15 pt-5"
                        style={{ transform: 'translateZ(20px)' }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-luxe-sans text-[10px] tracking-[0.28em] text-[#F5E9C8] uppercase transition-transform duration-300 group-hover:translate-x-1">
                            <span>Enter Salon</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#E7D095]" strokeWidth={1.4} />
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onInquireHouse(`${house.name} — Exclusive Bespoke Commission`);
                            }}
                            className="font-luxe-sans text-[9px] tracking-[0.26em] text-[#B8AE9D] uppercase transition-colors hover:text-[#F5E9C8]"
                          >
                            Commission
                          </button>
                        </div>
                      </div>
                    </CoutureVaultCard>
                  );
                })}
              </div>

              {/* Quiet Editorial Atelier Invitation Strip */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 1.4 }}
                className="mt-16 flex flex-col items-center justify-between gap-6 border-y border-[#E7D095]/20 bg-black/52 px-6 py-8 backdrop-blur-xl sm:flex-row sm:px-10"
              >
                <div>
                  <p className="font-luxe-sans text-[9px] tracking-[0.38em] text-[#C9A85C] uppercase">
                    Private Haute Joaillerie Commission
                  </p>
                  <p className="mt-2 font-couture text-xl italic text-[#EFE6D7] sm:text-2xl">
                    “Every bespoke creation begins with a private conversation in our Mumbai salon.”
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onInquireHouse('Exclusive Range — Private Bespoke Commission')
                  }
                  className="gold-shimmer-hover inline-flex shrink-0 items-center gap-3 border border-[#E7D095]/75 bg-[#C9A85C] px-7 py-3.5 font-luxe-sans text-[10px] font-medium tracking-[0.3em] text-black uppercase transition-colors hover:bg-[#E7D095]"
                >
                  <span>Request Private Viewing</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </motion.div>
            </motion.section>
          ) : (
            /* SELECTED HOUSE SALON — PRIVATE HAUTE-JOAILLERIE CHAMBER */
            <motion.section
              key={activeHouse.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Hero Editorial Split */}
              <div className="relative grid grid-cols-1 items-center gap-12 border border-[#E7D095]/22 bg-[#060504]/80 p-8 backdrop-blur-2xl lg:grid-cols-12 lg:p-14">
                <div className="flex justify-center lg:col-span-5">
                  <div className="relative flex h-80 w-72 items-center justify-center overflow-hidden rounded-t-[150px] border border-[#E7D095]/48 bg-black p-8 shadow-[0_28px_80px_rgba(0,0,0,0.92),inset_0_0_48px_rgba(231,208,149,0.1)]">
                    <div className="pointer-events-none absolute inset-2.5 rounded-t-[140px] border border-[#C9A85C]/25" />
                    <img
                      src={activeHouse.heroImage}
                      alt={activeHouse.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <h1 className="font-atelier text-4xl tracking-[0.1em] text-gold-foil uppercase sm:text-5xl lg:text-6xl">
                    {activeHouse.name}
                  </h1>
                  <p className="mt-2 font-couture text-2xl italic text-[#E7D095]">
                    {activeHouse.subtitle}
                  </p>
                  <p className="mt-6 max-w-2xl font-couture text-lg leading-relaxed text-[#D8CEBE]">
                    {activeHouse.manifesto}
                  </p>

                  {/* 3 Refined Craft Pillars */}
                  <div className="mt-9 grid grid-cols-1 gap-5 border-y border-[#E7D095]/16 py-6 sm:grid-cols-3">
                    {activeHouse.pillars.map((pillar) => (
                      <div key={pillar.label}>
                        <p className="font-luxe-sans text-[9px] tracking-[0.3em] text-[#C9A85C] uppercase">
                          {pillar.label}
                        </p>
                        <p className="mt-1.5 font-couture text-base text-[#F5F1E8]">
                          {pillar.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-9 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() =>
                        onInquireHouse(`${activeHouse.name} — Private Viewing & Commission`)
                      }
                      className="gold-shimmer-hover inline-flex items-center gap-2.5 border border-[#E7D095] bg-[#C9A85C] px-7 py-3.5 font-luxe-sans text-[10px] font-medium tracking-[0.28em] text-black uppercase transition-colors hover:bg-[#E7D095]"
                    >
                      <span>Private Commission</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedHouseId(null)}
                      className="inline-flex items-center gap-2 border-b border-[#E7D095]/45 pb-1 font-luxe-sans text-[10px] tracking-[0.28em] text-[#E7D095] uppercase transition-colors hover:border-[#F5E9C8] hover:text-[#F5E9C8]"
                    >
                      <span>All Three Houses</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Signature Pieces in 3D Specular Couture Cards */}
              <div className="mt-16">
                <div className="mb-9 flex items-end justify-between border-b border-white/[0.08] pb-5">
                  <div>
                    <p className="font-luxe-sans text-[9px] tracking-[0.38em] text-[#C9A85C] uppercase">
                      Private Vault Selections
                    </p>
                    <h2 className="mt-2 font-atelier text-3xl tracking-[0.12em] text-[#F5F1E8] uppercase">
                      Signature Creations
                    </h2>
                  </div>
                  <p className="hidden font-couture text-sm italic text-[#B5AB99] sm:block">
                    Price on Private Request
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                  {activeHouseProducts.map((product, idx) => (
                    <CoutureVaultCard
                      key={product.id}
                      delay={0.08 * idx}
                      onClick={() => onInspectProduct(product)}
                      innerClassName="p-6 sm:p-7"
                    >
                      <div
                        className="relative z-20 flex h-60 items-center justify-center bg-black p-5"
                        style={{ transform: 'translateZ(30px)' }}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-108"
                        />
                      </div>

                      <div
                        className="relative z-20 mt-6 border-t border-[#E7D095]/15 pt-4"
                        style={{ transform: 'translateZ(18px)' }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-luxe-sans text-[9px] tracking-[0.28em] text-[#C9A85C] uppercase">
                            Ref. {product.referenceCode}
                          </span>
                          <span className="font-couture text-xs italic text-[#A89E8E]">
                            Price on Request
                          </span>
                        </div>
                        <h3 className="mt-2 font-atelier text-xl tracking-[0.06em] text-[#F5F1E8] transition-colors group-hover:text-[#F5E9C8]">
                          {product.name}
                        </h3>
                        <p className="mt-1 font-couture text-sm italic text-[#A89E8E]">
                          {product.metal}
                        </p>

                        <div className="mt-5 flex items-center justify-between">
                          <span className="font-luxe-sans text-[9px] tracking-[0.26em] text-[#E7D095] uppercase">
                            Inspect →
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onInquireProduct(product);
                            }}
                            className="border border-[#E7D095]/45 px-4 py-1.5 font-luxe-sans text-[9px] tracking-[0.26em] text-[#F5E9C8] uppercase transition-colors hover:bg-[#C9A85C] hover:text-black"
                          >
                            Inquire
                          </button>
                        </div>
                      </div>
                    </CoutureVaultCard>
                  ))}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Whisper-Subtle Bottom-Right Sound Dot (Main Exclusive Page Only) */}
      <AnimatePresence>
        {!selectedHouseId && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={handleToggleAmbientMute}
            aria-label={isMuted || audioBlocked ? 'Unmute ambience' : 'Mute ambience'}
            title={isMuted || audioBlocked ? 'Enable score' : 'Mute score'}
            className="fixed right-5 bottom-5 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#E7D095]/22 bg-black/65 text-[#E7D095]/65 backdrop-blur-md transition-all duration-300 hover:border-[#E7D095]/75 hover:text-[#F5E9C8]"
          >
            {isMuted || audioBlocked ? (
              <VolumeX className="h-3.5 w-3.5" strokeWidth={1.4} />
            ) : (
              <Volume2 className="h-3.5 w-3.5" strokeWidth={1.4} />
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
