import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bookmark, Menu, X } from 'lucide-react';
import { cn } from '../utils/cn';

interface NavbarProps {
  visible: boolean;
  shortlistCount: number;
  onOpenShortlist: () => void;
  onOpenGeneralInquiry: () => void;
  onOpenCelebsPage: () => void;
  onOpenArchivePage: () => void;
}

const SECTION_LINKS = [
  { label: 'Boutique', href: '#boutique' },
  { label: 'The Maison', href: '#maison' },
  { label: 'Ateliers', href: '#ateliers' },
];

export function Navbar({
  visible,
  shortlistCount,
  onOpenShortlist,
  onOpenGeneralInquiry,
  onOpenCelebsPage,
  onOpenArchivePage,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-black/85 backdrop-blur-xl"
          >
            <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
              {/* Brand Emblem */}
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center focus:outline-none"
                aria-label="Jewels by Queenie Home"
              >
                <img
                  src="/images/jbq-logo.png"
                  alt="Jewels by Queenie"
                  className="h-9 w-auto object-contain sm:h-10"
                />
              </a>

              {/* Center Editorial Navigation */}
              <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
                {SECTION_LINKS.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className="group relative py-1 text-[10px] font-medium tracking-[0.28em] text-[#E7D095]/80 uppercase transition-colors hover:text-[#F5E9C8]"
                  >
                    {item.label}
                    <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#C9A85C] transition-transform duration-300 group-hover:scale-x-100" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={onOpenCelebsPage}
                  className="group relative py-1 text-[10px] font-medium tracking-[0.28em] text-[#E7D095]/80 uppercase transition-colors hover:text-[#F5E9C8]"
                >
                  Celebs
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#C9A85C] transition-transform duration-300 group-hover:scale-x-100" />
                </button>
                <button
                  type="button"
                  onClick={onOpenArchivePage}
                  className="group relative py-1 text-[10px] font-medium tracking-[0.28em] text-[#E7D095]/80 uppercase transition-colors hover:text-[#F5E9C8]"
                >
                  Archive
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#C9A85C] transition-transform duration-300 group-hover:scale-x-100" />
                </button>
              </nav>

              {/* Right Quiet Luxury Actions */}
              <div className="flex items-center gap-4 sm:gap-6">
                <button
                  type="button"
                  onClick={onOpenShortlist}
                  className={cn(
                    'relative inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.24em] uppercase transition-colors',
                    shortlistCount > 0
                      ? 'text-[#F5E9C8]'
                      : 'text-[#E7D095]/75 hover:text-[#F5E9C8]'
                  )}
                  aria-label={`Private Inquiry List (${shortlistCount} pieces)`}
                >
                  <Bookmark className="h-3.5 w-3.5 text-[#C9A85C]" strokeWidth={1.5} />
                  <span className="hidden sm:inline">Selection</span>
                  {shortlistCount > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C9A85C] px-1 text-[9px] font-semibold text-black">
                      {shortlistCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenGeneralInquiry}
                  className="hidden border border-[#C9A85C]/65 bg-[#C9A85C]/10 px-5 py-2.5 text-[10px] font-medium tracking-[0.26em] text-[#F5E9C8] uppercase transition-all duration-300 hover:bg-[#C9A85C] hover:text-black sm:inline-flex"
                >
                  Private Viewing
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
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {visible && mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[74px] z-40 border-b border-white/10 bg-black/95 px-6 py-8 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-5">
              {SECTION_LINKS.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="text-left font-display text-sm tracking-[0.28em] text-[#E7D095] uppercase"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCelebsPage();
                }}
                className="text-left font-display text-sm tracking-[0.28em] text-[#E7D095] uppercase"
              >
                Celebs Collab
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenArchivePage();
                }}
                className="text-left font-display text-sm tracking-[0.28em] text-[#E7D095] uppercase"
              >
                Boutique Archive
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenGeneralInquiry();
                }}
                className="mt-2 w-full border border-[#C9A85C] bg-[#C9A85C] px-5 py-3 text-[11px] font-semibold tracking-[0.24em] text-black uppercase"
              >
                Book Private Viewing
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
