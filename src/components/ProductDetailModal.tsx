import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bookmark, BookmarkCheck, Gem, ShieldCheck, Sparkles, X } from 'lucide-react';
import type { JewelryProduct } from '../types/jewelry';
import { cn } from '../utils/cn';

interface ProductDetailModalProps {
  product: JewelryProduct | null;
  isShortlisted: boolean;
  onClose: () => void;
  onToggleShortlist: (product: JewelryProduct) => void;
  onRaiseInquiry: (product: JewelryProduct) => void;
}

export function ProductDetailModal({
  product,
  isShortlisted,
  onClose,
  onToggleShortlist,
  onRaiseInquiry,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl border border-[#C9A85C]/35 bg-[#080706] shadow-[0_32px_100px_rgba(0,0,0,0.95)] md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A85C]/30 bg-black/80 text-[#E7D095] transition-colors hover:border-[#C9A85C] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Visual Showcase */}
            <div className="relative flex min-h-[300px] items-center justify-center bg-black p-8 md:col-span-6 md:min-h-[480px]">
              <div
                className="pointer-events-none absolute h-64 w-64 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(201,168,92,0.2) 0%, transparent 72%)',
                }}
              />
              <img
                src={product.image}
                alt={product.name}
                className="relative z-10 max-h-[380px] w-auto object-contain"
              />
            </div>

            {/* Right Atelier Specifications */}
            <div className="flex flex-col justify-between border-t border-[#C9A85C]/18 p-6 sm:p-8 md:col-span-6 md:border-t-0 md:border-l">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#C9A85C]/35 bg-[#C9A85C]/10 px-3 py-1 text-[10px] font-medium tracking-[0.22em] text-[#E7D095] uppercase">
                    {product.collection}
                  </span>
                  <span className="font-mono text-[11px] tracking-widest text-[#A39A8B]">
                    REF. {product.referenceCode}
                  </span>
                </div>

                <h3 className="font-display text-2xl leading-snug tracking-[0.06em] text-[#F5F1E8] sm:text-3xl">
                  {product.name}
                </h3>

                <p className="mt-4 font-editorial text-lg leading-relaxed text-[#C9C0B0]">
                  {product.description}
                </p>

                {/* Craftsmanship Details */}
                <div className="mt-6 space-y-3 border-y border-[#C9A85C]/15 py-5 text-xs">
                  <div className="flex items-start justify-between gap-4">
                    <span className="tracking-[0.2em] text-[#A39A8B] uppercase">Category</span>
                    <span className="text-right font-medium text-[#F5F1E8]">
                      {product.category}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="tracking-[0.2em] text-[#A39A8B] uppercase">Precious Metal</span>
                    <span className="text-right font-medium text-[#F5F1E8]">{product.metal}</span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="tracking-[0.2em] text-[#A39A8B] uppercase">Gemstones</span>
                    <span className="text-right font-medium text-[#E7D095]">
                      {product.gemstones.join(' · ')}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="tracking-[0.2em] text-[#A39A8B] uppercase">Status</span>
                    <span className="inline-flex items-center gap-1.5 text-right font-medium text-[#C9A85C]">
                      <Gem className="h-3.5 w-3.5" />
                      {product.availability}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-[11px] font-light text-[#A39A8B]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#C9A85C]" />
                  <span>
                    Certified authenticity · Personally presented by the Jewels by Queenie Concierge
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onRaiseInquiry(product)}
                  className="gold-shimmer-hover inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A5833B] via-[#D8B96E] to-[#B69244] px-6 py-3.5 text-xs font-semibold tracking-[0.22em] text-black uppercase transition-all hover:shadow-[0_0_28px_rgba(201,168,92,0.45)]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Raise Private Inquiry</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleShortlist(product)}
                  className={cn(
                    'inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-xs font-medium tracking-[0.18em] uppercase transition-all',
                    isShortlisted
                      ? 'border-[#C9A85C] bg-[#C9A85C]/15 text-[#F5E9C8]'
                      : 'border-[#C9A85C]/35 text-[#E7D095] hover:border-[#C9A85C]'
                  )}
                >
                  {isShortlisted ? (
                    <>
                      <BookmarkCheck className="h-4 w-4 text-[#C9A85C]" />
                      <span>Shortlisted</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-4 w-4" />
                      <span>Shortlist</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
