import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import type { JewelryProduct, ProductCategory } from '@/types/jewelry';
import { JBQ_PRODUCTS } from '@/data/products';
import {
  JBQ_NAV_CATEGORIES,
  JBQ_NAV_COLLECTIONS,
  JBQ_NAV_EVENTS,
} from '@/data/navigation';
import { cn } from '../utils/cn';

type MegaTab = 'jewellery' | 'collection' | 'events' | 'media' | null;

interface NavbarProps {
  visible: boolean;
  onSelectCategory: (category: ProductCategory) => void;
  onSelectCollection: (collectionName: string) => void;
  onInquireTopic: (topic: string) => void;
  onInspectProduct: (product: JewelryProduct) => void;
  onOpenCelebsPage: () => void;
  onOpenQueeniePage: () => void;
  onOpenArchivePage: () => void;
  onOpenExclusiveRange: () => void;
}

const PRODUCT_BY_ID = new Map<string, JewelryProduct>(JBQ_PRODUCTS.map((p) => [p.id, p]));

export function Navbar({
  visible,
  onSelectCategory,
  onSelectCollection,
  onInquireTopic,
  onInspectProduct,
  onOpenCelebsPage,
  onOpenQueeniePage,
  onOpenArchivePage,
  onOpenExclusiveRange,
}: NavbarProps) {
  const [activeTab, setActiveTab] = useState<MegaTab>(null);
  const [hoveredCatIndex, setHoveredCatIndex] = useState(6); // Default to Necklaces Couture Collar
  const [hoveredColIndex, setHoveredColIndex] = useState(6); // Default to Fire & Ice
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'jewellery' | 'collection' | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!visible) {
      setActiveTab(null);
      setMobileOpen(false);
    }
  }, [visible]);

  useEffect(() => {
    if (!activeTab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveTab(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTab]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openTab = (tab: MegaTab) => {
    clearCloseTimer();
    setActiveTab(tab);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveTab(null);
    }, 150);
  };

  const closeAll = () => {
    clearCloseTimer();
    setActiveTab(null);
    setMobileOpen(false);
  };

  const scrollToReels = () => {
    closeAll();
    const el = document.getElementById('viral-reels');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCollectionClick = (item: (typeof JBQ_NAV_COLLECTIONS)[number]) => {
    closeAll();
    if (item.filterName) {
      onSelectCollection(item.filterName);
    } else {
      onInquireTopic(`${item.label} Collection — Private Archive Inquiry`);
    }
  };

  const activeCategory = JBQ_NAV_CATEGORIES[hoveredCatIndex] ?? JBQ_NAV_CATEGORIES[6];
  const activeCollection = JBQ_NAV_COLLECTIONS[hoveredColIndex] ?? JBQ_NAV_COLLECTIONS[6];
  const activePreviewProduct = activeCategory.productId
    ? PRODUCT_BY_ID.get(activeCategory.productId)
    : undefined;

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onMouseLeave={scheduleClose}
            className="fixed inset-x-0 top-0 z-50"
          >
            {/* Primary Top Navbar */}
            <header className="relative z-20 border-b border-[#E7D095]/15 bg-black/88 backdrop-blur-2xl">
              <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
                {/* Brand Emblem */}
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    closeAll();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center focus:outline-none"
                  aria-label="Jewels by Queenie Home"
                >
                  <img
                    src="/images/jbq-logo.png"
                    alt="Jewels by Queenie"
                    className="h-12 w-auto object-contain sm:h-14 lg:h-[58px]"
                  />
                </a>

                {/* Center Official JBQ Navigation — Jewellery · Collection · Events · Media */}
                <nav
                  className="hidden h-full items-center gap-10 md:flex lg:gap-12"
                  aria-label="Main navigation"
                >
                  {(
                    [
                      { id: 'jewellery', label: 'Jewellery', hasMenu: true },
                      { id: 'collection', label: 'Collection', hasMenu: true },
                      { id: 'events', label: 'Events', hasMenu: true },
                      { id: 'media', label: 'Media', hasMenu: true },
                    ] as const
                  ).map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => openTab(item.id)}
                        onFocus={() => openTab(item.id)}
                        onClick={() =>
                          setActiveTab((curr) => (curr === item.id ? null : item.id))
                        }
                        aria-expanded={isActive}
                        className={cn(
                          'relative flex h-full items-center gap-1.5 text-[10px] font-medium tracking-[0.3em] uppercase transition-colors duration-300 focus:outline-none',
                          isActive
                            ? 'text-[#F5E9C8]'
                            : 'text-[#E7D095]/80 hover:text-[#F5E9C8]'
                        )}
                      >
                        <span>{item.label}</span>
                        {item.hasMenu && (
                          <ChevronDown
                            className={cn(
                              'h-3 w-3 text-[#C9A85C]/80 transition-transform duration-300',
                              isActive && 'rotate-180 text-[#F5E9C8]'
                            )}
                            strokeWidth={1.6}
                          />
                        )}
                        {isActive && (
                          <motion.span
                            layoutId="jbq-nav-underline"
                            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                            className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#E7D095] to-transparent"
                          />
                        )}
                      </button>
                    );
                  })}
                </nav>

                {/* Right Action — Exclusive Range with Gilded Botanical Floral Backdrop */}
                <div className="flex items-center gap-3 sm:gap-5">
                  <button
                    type="button"
                    onClick={() => {
                      closeAll();
                      onOpenExclusiveRange();
                    }}
                    className="gold-shimmer-hover group relative inline-flex items-center gap-2.5 overflow-hidden border border-[#E7D095]/70 bg-black px-5 py-2.5 font-luxe-sans text-[10px] font-medium tracking-[0.28em] text-[#F5E9C8] uppercase shadow-[0_0_24px_rgba(201,168,92,0.16)] transition-all duration-500 hover:border-[#F5E9C8] hover:shadow-[0_0_34px_rgba(231,208,149,0.34)] sm:px-7 sm:py-3"
                  >
                    {/* Gilded Gold Botanical Flower Backdrop */}
                    <img
                      src="/images/exclusive-floral-btn.jpg"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:opacity-100"
                    />
                    {/* Subtle center obsidian vignette keeping typography razor-crisp */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-black/68 to-black/35 transition-opacity duration-500 group-hover:via-black/55"
                    />
                    {/* Inner hairline gold filigree frame */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[2px] border border-[#E7D095]/28 transition-colors duration-500 group-hover:border-[#F5E9C8]/55"
                    />
                    <span className="relative z-10 drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)]">
                      Exclusive Range
                    </span>
                    <ArrowUpRight
                      className="relative z-10 h-3.5 w-3.5 text-[#E7D095] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5E9C8]"
                      strokeWidth={1.6}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="inline-flex h-9 w-9 items-center justify-center text-[#E7D095] md:hidden"
                    aria-label="Toggle Menu"
                  >
                    {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </header>

            {/* Full-Width Luxury Mega Menu Curtain (Desktop) */}
            <AnimatePresence>
              {activeTab && (
                <motion.div
                  key="jbq-mega-panel"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={clearCloseTimer}
                  onMouseLeave={scheduleClose}
                  className="relative z-10 hidden border-b border-[#E7D095]/22 bg-[#040404]/97 shadow-[0_32px_90px_rgba(0,0,0,0.92)] backdrop-blur-2xl md:block"
                >
                  <div className="mx-auto max-w-[1440px] px-10 py-10 lg:px-14">
                    {/* TAB 1: JEWELLERY — 10 Official Categories + Live Floating Jewel Preview */}
                    {activeTab === 'jewellery' && (
                      <div className="grid grid-cols-12 items-center gap-12">
                        {/* Left 7 cols: 10 Official JBQ Categories */}
                        <div className="col-span-7 border-r border-white/[0.08] pr-10">
                          <div className="mb-6 flex items-center justify-between">
                            <p className="text-[9px] font-semibold tracking-[0.34em] text-[#C9A85C] uppercase">
                              Jewellery Categories
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                closeAll();
                                onOpenArchivePage();
                              }}
                              className="inline-flex items-center gap-1 text-[9px] font-medium tracking-[0.24em] text-[#E7D095] uppercase transition-colors hover:text-[#F5E9C8]"
                            >
                              <span>View All</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-x-10 gap-y-2.5">
                            {JBQ_NAV_CATEGORIES.map((cat, idx) => {
                              const active = idx === hoveredCatIndex;
                              return (
                                <button
                                  key={cat.label}
                                  type="button"
                                  onMouseEnter={() => setHoveredCatIndex(idx)}
                                  onFocus={() => setHoveredCatIndex(idx)}
                                  onClick={() => {
                                    closeAll();
                                    onSelectCategory(cat.targetCategory);
                                  }}
                                  className={cn(
                                    'group flex items-center justify-between border-b border-white/[0.05] py-2 text-left transition-all duration-200 focus:outline-none',
                                    active
                                      ? 'translate-x-1 border-[#E7D095]/30 text-[#F5E9C8]'
                                      : 'text-[#B9B0A0] hover:text-[#E7D095]'
                                  )}
                                >
                                  <span className="font-display text-xs tracking-[0.16em] uppercase">
                                    {cat.label}
                                  </span>
                                  <span
                                    className={cn(
                                      'text-[11px] text-[#C9A85C] transition-opacity duration-200',
                                      active ? 'opacity-100' : 'opacity-0'
                                    )}
                                  >
                                    →
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Right 5 cols: Live Floating Jet-Black HD Jewel Preview */}
                        <div className="col-span-5 flex flex-col items-center text-center">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeCategory.label}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.97 }}
                              transition={{ duration: 0.25 }}
                              className="flex flex-col items-center"
                            >
                              <div
                                onClick={() => {
                                  if (activePreviewProduct) {
                                    closeAll();
                                    onInspectProduct(activePreviewProduct);
                                  }
                                }}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if ((e.key === 'Enter' || e.key === ' ') && activePreviewProduct) {
                                    e.preventDefault();
                                    closeAll();
                                    onInspectProduct(activePreviewProduct);
                                  }
                                }}
                                className="flex h-56 w-56 cursor-pointer items-center justify-center border border-[#E7D095]/22 bg-black p-5 transition-colors hover:border-[#E7D095]/55"
                              >
                                <img
                                  src={activeCategory.previewImage}
                                  alt={activeCategory.previewTitle}
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>

                              <p className="mt-4 font-mono text-[10px] tracking-[0.26em] text-[#C9A85C] uppercase">
                                Ref. {activeCategory.previewRef}
                              </p>
                              <p className="mt-1 font-display text-base tracking-[0.08em] text-[#F5F1E8]">
                                {activeCategory.previewTitle}
                              </p>
                              <button
                                type="button"
                                onClick={() => {
                                  closeAll();
                                  onSelectCategory(activeCategory.targetCategory);
                                }}
                                className="mt-3 inline-flex items-center gap-1 border-b border-[#C9A85C]/60 pb-0.5 text-[9px] font-medium tracking-[0.24em] text-[#E7D095] uppercase transition-colors hover:border-[#F5E9C8] hover:text-[#F5E9C8]"
                              >
                                <span>Explore {activeCategory.label}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </button>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </div>
                    )}

                    {/* TAB 2: COLLECTION — All 19 Official JBQ Collections + Live Muse Preview */}
                    {activeTab === 'collection' && (
                      <div className="grid grid-cols-12 items-center gap-10">
                        <div className="col-span-8 border-r border-white/[0.08] pr-8">
                          <div className="mb-5 flex items-center justify-between">
                            <p className="text-[9px] font-semibold tracking-[0.34em] text-[#C9A85C] uppercase">
                              Signature Collections (19)
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                closeAll();
                                onOpenArchivePage();
                              }}
                              className="inline-flex items-center gap-1 text-[9px] font-medium tracking-[0.24em] text-[#E7D095] uppercase hover:text-[#F5E9C8]"
                            >
                              <span>Browse Full Archive</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </button>
                          </div>

                          <div className="grid grid-cols-3 gap-x-6 gap-y-2">
                            {JBQ_NAV_COLLECTIONS.map((col, idx) => {
                              const active = idx === hoveredColIndex;
                              return (
                                <button
                                  key={col.label}
                                  type="button"
                                  onMouseEnter={() => setHoveredColIndex(idx)}
                                  onFocus={() => setHoveredColIndex(idx)}
                                  onClick={() => handleCollectionClick(col)}
                                  className={cn(
                                    'py-1 text-left font-display text-xs tracking-[0.12em] uppercase transition-all duration-200 focus:outline-none',
                                    active
                                      ? 'translate-x-1 text-[#F5E9C8]'
                                      : 'text-[#B9B0A0] hover:text-[#E7D095]'
                                  )}
                                >
                                  {col.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="col-span-4 flex flex-col items-center text-center">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeCollection.label}
                              initial={{ opacity: 0, scale: 0.96 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.97 }}
                              transition={{ duration: 0.25 }}
                              className="flex flex-col items-center"
                            >
                              <div className="flex h-48 w-48 items-center justify-center overflow-hidden border border-[#E7D095]/22 bg-black p-3">
                                <img
                                  src={activeCollection.previewImage}
                                  alt={activeCollection.label}
                                  className={cn(
                                    'h-full w-full',
                                    activeCollection.label === 'Festive'
                                      ? 'object-cover object-top'
                                      : 'object-contain'
                                  )}
                                />
                              </div>
                              <p className="mt-4 font-display text-base tracking-[0.14em] text-gold-foil uppercase">
                                {activeCollection.label}
                              </p>
                              <p className="mt-1.5 max-w-xs font-editorial text-sm leading-relaxed text-[#B9B0A0]">
                                {activeCollection.tagline}
                              </p>
                              <button
                                type="button"
                                onClick={() => handleCollectionClick(activeCollection)}
                                className="mt-3 inline-flex items-center gap-1 border-b border-[#C9A85C]/60 pb-0.5 text-[9px] font-medium tracking-[0.24em] text-[#E7D095] uppercase hover:border-[#F5E9C8] hover:text-[#F5E9C8]"
                              >
                                <span>Inquire Collection</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </button>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </div>
                    )}

                    {/* TAB 3: EVENTS — Flagship Showcases & Trunk Shows */}
                    {activeTab === 'events' && (
                      <div className="grid grid-cols-12 items-start gap-8">
                        <div className="col-span-9 grid grid-cols-2 gap-6">
                          {JBQ_NAV_EVENTS.map((ev) => (
                            <button
                              key={ev.title}
                              type="button"
                              onClick={() => {
                                closeAll();
                                onInquireTopic(`Private Event / Showcase — ${ev.title}`);
                              }}
                              className="group border border-white/[0.08] bg-black p-5 text-left transition-colors hover:border-[#E7D095]/45"
                            >
                              <p className="text-[9px] font-medium tracking-[0.28em] text-[#C9A85C] uppercase">
                                {ev.location}
                              </p>
                              <h3 className="mt-1.5 font-display text-sm tracking-[0.1em] text-[#F5F1E8] transition-colors group-hover:text-[#E7D095]">
                                {ev.title}
                              </h3>
                              <p className="mt-2 font-editorial text-sm leading-relaxed text-[#A39A8B]">
                                {ev.detail}
                              </p>
                            </button>
                          ))}
                        </div>

                        <div className="col-span-3 flex h-full flex-col justify-between border-l border-white/[0.08] pl-8">
                          <div>
                            <p className="text-[9px] font-semibold tracking-[0.34em] text-[#C9A85C] uppercase">
                              Private Invitations
                            </p>
                            <p className="mt-3 font-editorial text-lg leading-relaxed text-[#E7D095]">
                              Receive invitations to Mumbai salon previews &amp; international trunk
                              shows.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              closeAll();
                              onInquireTopic('Private Trunk Show & Event Invitation Request');
                            }}
                            className="mt-6 inline-flex w-fit items-center gap-2 border border-[#C9A85C] bg-[#C9A85C] px-5 py-3 text-[10px] font-semibold tracking-[0.24em] text-black uppercase transition-colors hover:bg-[#E7D095]"
                          >
                            <span>Request Invite</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* TAB 4: MEDIA — Celebs Collab · Viral Reels · Queenie Singh Story */}
                    {activeTab === 'media' && (
                      <div className="grid grid-cols-3 gap-7">
                        {[
                          {
                            eyebrow: 'Worn By Icons',
                            title: 'Celebs Collab',
                            image: '/images/celebs/collab-hero.jpg',
                            action: () => {
                              closeAll();
                              onOpenCelebsPage();
                            },
                          },
                          {
                            eyebrow: '@jewelsbyqueenie',
                            title: 'Viral Reels & Films',
                            image: '/images/reels/reel-01.jpg',
                            action: scrollToReels,
                          },
                          {
                            eyebrow: 'The Maison & Press',
                            title: 'Queenie Singh Story',
                            image: '/images/queenie-singh.jpg',
                            action: () => {
                              closeAll();
                              onOpenQueeniePage();
                            },
                          },
                        ].map((card) => (
                          <button
                            key={card.title}
                            type="button"
                            onClick={card.action}
                            className="group relative aspect-[16/10] overflow-hidden border border-white/[0.1] bg-black text-left transition-colors hover:border-[#E7D095]/55"
                          >
                            <img
                              src={card.image}
                              alt={card.title}
                              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                              <div>
                                <p className="text-[9px] tracking-[0.3em] text-[#C9A85C] uppercase">
                                  {card.eyebrow}
                                </p>
                                <p className="mt-1 font-display text-lg tracking-[0.1em] text-[#F5F1E8] transition-colors group-hover:text-[#E7D095]">
                                  {card.title}
                                </p>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-[#E7D095] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dimmed Backdrop Below Open Mega Menu */}
      <AnimatePresence>
        {visible && activeTab && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeAll}
            className="fixed inset-0 z-40 hidden bg-black/65 backdrop-blur-xs md:block"
          />
        )}
      </AnimatePresence>

      {/* Mobile Full Accordion Drawer */}
      <AnimatePresence>
        {visible && mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[82px] bottom-0 z-40 overflow-y-auto border-t border-white/10 bg-black/98 px-6 py-8 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-5">
              {/* Jewellery Accordion */}
              <div className="border-b border-white/10 pb-4">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((curr) => (curr === 'jewellery' ? null : 'jewellery'))
                  }
                  className="flex w-full items-center justify-between font-display text-sm tracking-[0.26em] text-[#E7D095] uppercase"
                >
                  <span>Jewellery</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-[#C9A85C] transition-transform',
                      mobileAccordion === 'jewellery' && 'rotate-180'
                    )}
                  />
                </button>
                {mobileAccordion === 'jewellery' && (
                  <div className="mt-4 grid grid-cols-2 gap-3 pl-1">
                    {JBQ_NAV_CATEGORIES.map((cat) => (
                      <button
                        key={cat.label}
                        type="button"
                        onClick={() => {
                          closeAll();
                          onSelectCategory(cat.targetCategory);
                        }}
                        className="text-left text-xs tracking-[0.12em] text-[#CFC5B4] uppercase hover:text-[#F5E9C8]"
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Collection Accordion */}
              <div className="border-b border-white/10 pb-4">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((curr) => (curr === 'collection' ? null : 'collection'))
                  }
                  className="flex w-full items-center justify-between font-display text-sm tracking-[0.26em] text-[#E7D095] uppercase"
                >
                  <span>Collection</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-[#C9A85C] transition-transform',
                      mobileAccordion === 'collection' && 'rotate-180'
                    )}
                  />
                </button>
                {mobileAccordion === 'collection' && (
                  <div className="mt-4 grid grid-cols-2 gap-3 pl-1">
                    {JBQ_NAV_COLLECTIONS.map((col) => (
                      <button
                        key={col.label}
                        type="button"
                        onClick={() => handleCollectionClick(col)}
                        className="text-left text-xs tracking-[0.1em] text-[#CFC5B4] uppercase hover:text-[#F5E9C8]"
                      >
                        {col.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onInquireTopic('Private Trunk Shows & JBQ Events');
                }}
                className="border-b border-white/10 pb-4 text-left font-display text-sm tracking-[0.26em] text-[#E7D095] uppercase"
              >
                Events
              </button>

              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onOpenCelebsPage();
                }}
                className="border-b border-white/10 pb-4 text-left font-display text-sm tracking-[0.26em] text-[#E7D095] uppercase"
              >
                Media · Celebs Collab
              </button>

              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onOpenQueeniePage();
                }}
                className="border-b border-white/10 pb-4 text-left font-display text-sm tracking-[0.26em] text-[#E7D095] uppercase"
              >
                Queenie Singh Story
              </button>

              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onOpenExclusiveRange();
                }}
                className="relative mt-3 flex w-full items-center justify-center gap-2.5 overflow-hidden border border-[#E7D095]/75 bg-black px-5 py-4 font-luxe-sans text-[11px] font-medium tracking-[0.28em] text-[#F5E9C8] uppercase"
              >
                <img
                  src="/images/exclusive-floral-btn.jpg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-black/70 to-black/35"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[2px] border border-[#E7D095]/30"
                />
                <span className="relative z-10">Exclusive Range</span>
                <ArrowUpRight className="relative z-10 h-3.5 w-3.5 text-[#E7D095]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
