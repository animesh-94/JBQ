import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { JBQ_ATELIERS, JBQ_CONTACT } from '@/data/collections';
import { cn } from '@/utils/cn';

export interface LivingFurFooterProps {
  className?: string;
  onOpenQueeniePage?: () => void;
  onOpenCelebsPage?: () => void;
  onOpenArchivePage?: () => void;
  onOpenInquiry?: () => void;
}

/**
 * Monumental full-viewport editorial footer inspired by LivingFurFooter's 5-column
 * architectural composition, redesigned in Jewels by Queenie's obsidian & champagne gold
 * palette with Mumbai atelier addresses and Queenie Singh's composed portrait at center.
 */
export function LivingFurFooter({
  className = '',
  onOpenQueeniePage,
  onOpenCelebsPage,
  onOpenArchivePage,
  onOpenInquiry,
}: LivingFurFooterProps) {
  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      id="ateliers"
      className={cn(
        'relative isolate flex min-h-[760px] w-full flex-col justify-between overflow-hidden border-t border-white/[0.08] bg-black text-[#F5F1E8] sm:min-h-[96svh]',
        className
      )}
    >
      {/* Subtle deep crimson-gold ambient halo behind Queenie's composed center portrait */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 58% 48% at 50% 82%, rgba(105, 24, 28, 0.55) 0%, rgba(201, 168, 92, 0.08) 46%, rgba(0, 0, 0, 0) 78%)',
        }}
      />

      {/* Top Architectural 5-Column Grid (Emblem + Explore + Addresses + Follow + Private Client) */}
      <div className="relative z-20 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-6 pt-14 pb-8 sm:grid-cols-2 sm:px-10 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:px-14">
        {/* Column 1: Brand Emblem */}
        <div className="lg:col-span-3">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Jewels by Queenie Home"
            className="inline-block transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none"
          >
            <img
              src="/images/jbq-logo.png"
              alt="Jewels by Queenie"
              loading="lazy"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </a>
          <p className="mt-4 max-w-[220px] font-editorial text-base leading-relaxed text-[#A39A8B]">
            Haute joaillerie crafted in Mumbai by Queenie Singh. Acquired strictly by private
            inquiry.
          </p>
        </div>

        {/* Column 2: Explore */}
        <nav className="lg:col-span-2" aria-label="Explore">
          <h2 className="mb-4 text-[10px] font-semibold tracking-[0.32em] text-[#C9A85C] uppercase">
            Explore
          </h2>
          <ul className="space-y-2.5 text-xs font-light text-[#D5CBB8]">
            <li>
              <button
                type="button"
                onClick={() => scrollToSection('#boutique')}
                className="transition-colors hover:text-[#F5E9C8]"
              >
                Boutique Collection
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenArchivePage?.()}
                className="transition-colors hover:text-[#F5E9C8]"
              >
                Jewellery Archive
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenCelebsPage?.()}
                className="transition-colors hover:text-[#F5E9C8]"
              >
                Celebs Collab
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => scrollToSection('#viral-reels')}
                className="transition-colors hover:text-[#F5E9C8]"
              >
                Viral Reels
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenQueeniePage?.()}
                className="transition-colors hover:text-[#E7D095]"
              >
                Queenie Singh Story
              </button>
            </li>
          </ul>
        </nav>

        {/* Column 3: Mumbai Salons & Addresses */}
        <div className="sm:col-span-2 lg:col-span-3">
          <h2 className="mb-4 text-[10px] font-semibold tracking-[0.32em] text-[#C9A85C] uppercase">
            Mumbai Ateliers
          </h2>
          <ul className="space-y-3.5 text-xs font-light text-[#B9B0A0]">
            {JBQ_ATELIERS.map((salon) => (
              <li key={salon.name}>
                <p className="font-medium tracking-[0.08em] text-[#F5E9C8]">{salon.name}</p>
                <p className="mt-0.5 leading-relaxed text-[#A39A8B]">{salon.address}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Connect */}
        <nav className="lg:col-span-2" aria-label="Connect">
          <h2 className="mb-4 text-[10px] font-semibold tracking-[0.32em] text-[#C9A85C] uppercase">
            Connect
          </h2>
          <ul className="space-y-2.5 text-xs font-light text-[#D5CBB8]">
            <li>
              <a
                href={JBQ_CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#F5E9C8]"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${JBQ_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#F5E9C8]"
              >
                WhatsApp Concierge
              </a>
            </li>
            <li>
              <a
                href={JBQ_CONTACT.website}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#F5E9C8]"
              >
                jewelsbyqueenie.com
              </a>
            </li>
          </ul>
        </nav>

        {/* Column 5: Private Client */}
        <div className="lg:col-span-2">
          <h2 className="mb-4 text-[10px] font-semibold tracking-[0.32em] text-[#C9A85C] uppercase">
            Private Client
          </h2>
          <ul className="space-y-2.5 text-xs font-light text-[#D5CBB8]">
            <li>
              <button
                type="button"
                onClick={() => onOpenInquiry?.()}
                className="border-b border-[#C9A85C]/60 pb-0.5 text-[#E7D095] transition-colors hover:border-[#F5E9C8] hover:text-[#F5E9C8]"
              >
                Book Private Viewing
              </button>
            </li>
            <li>
              <a
                href={`tel:${JBQ_CONTACT.phoneDisplay.replace(/\s+/g, '')}`}
                className="transition-colors hover:text-[#F5E9C8]"
              >
                {JBQ_CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`tel:${JBQ_CONTACT.secondaryPhone.replace(/\s+/g, '')}`}
                className="transition-colors hover:text-[#F5E9C8]"
              >
                {JBQ_CONTACT.secondaryPhone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${JBQ_CONTACT.email}`}
                className="transition-colors hover:text-[#F5E9C8]"
              >
                {JBQ_CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Centerpiece Stage: Composed Queenie Singh Portrait (Replaces Fur Animation) */}
      <div className="relative z-10 mt-auto flex w-full flex-col items-center justify-end pt-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => onOpenQueeniePage?.()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenQueeniePage?.();
            }
          }}
          aria-label="Open Queenie Singh Story & Tribute Page"
          className="group relative w-full max-w-[980px] cursor-pointer overflow-hidden px-4"
        >
          <img
            src="/images/queenie-singh.jpg"
            alt="Queenie Singh — Jewels by Queenie"
            loading="lazy"
            decoding="async"
            className="mx-auto block max-h-[46vh] w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:max-h-[52vh]"
          />

          {/* Seamless obsidian feathered vignette on all 4 edges */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 82%, rgba(0,0,0,1) 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.96) 100%)',
            }}
          />

          {/* Floating Centered Signature Link over Lower Edge (echoing living-fur-footer's center anchor) */}
          <div className="absolute inset-x-0 bottom-10 z-20 flex flex-col items-center justify-center sm:bottom-12">
            <span className="inline-flex items-center gap-2 font-display text-lg tracking-[0.22em] text-[#F5F1E8] uppercase drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] transition-colors duration-300 group-hover:text-[#E7D095] sm:text-2xl">
              <span>Discover Queenie Singh</span>
              <ArrowUpRight className="h-5 w-5 text-[#C9A85C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </motion.div>

        {/* Bottom Legal Rail */}
        <div className="relative z-20 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-6 py-5 text-[11px] font-light tracking-[0.18em] text-[#A39A8B]/80 sm:px-10 lg:px-14">
          <span>© {new Date().getFullYear()} Jewels by Queenie</span>
          <span className="hidden text-[10px] tracking-[0.3em] text-[#C9A85C]/75 uppercase sm:inline">
            Mumbai · London · Dubai
          </span>
          <span>2026</span>
        </div>
      </div>
    </footer>
  );
}

export default LivingFurFooter;
