import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Trash2, X } from 'lucide-react';
import type { JewelryProduct } from '@/types/jewelry';
import { PrivateInquiryForm } from './PrivateInquiryForm';

interface InquiryDrawerModalProps {
  isOpen: boolean;
  items: JewelryProduct[];
  contextLabel?: string | null;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearItems: () => void;
}

export function InquiryDrawerModal({
  isOpen,
  items,
  contextLabel,
  onClose,
  onRemoveItem,
  onClearItems,
}: InquiryDrawerModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex justify-end bg-black/82 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Private Client Inquiry"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-[#050505] shadow-[-30px_0_90px_rgba(0,0,0,0.95)]"
          >
            {/* Minimal Architectural Header */}
            <div className="flex items-start justify-between border-b border-white/[0.08] px-7 py-7 sm:px-10">
              <div>
                <p className="text-[9px] font-medium tracking-[0.38em] text-[#C9A85C] uppercase">
                  Private Client Desk
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-normal tracking-[0.1em] text-[#F5F1E8]">
                  PRIVATE <span className="text-gold-foil">INQUIRY</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry panel"
                className="p-2 text-[#A39A8B] transition-colors hover:text-[#F5E9C8]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Airy Scrollable Form Body */}
            <div className="flex-1 overflow-y-auto px-7 py-8 sm:px-10">
              {/* Selected Pieces Strip (only shown when items or context exist) */}
              {(items.length > 0 || contextLabel) && (
                <div className="mb-8 border-b border-white/[0.08] pb-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[9px] font-medium tracking-[0.3em] text-[#C9A85C] uppercase">
                      {items.length > 0
                        ? `Selected Creations (${items.length})`
                        : 'Inquiry Subject'}
                    </span>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={onClearItems}
                        className="text-[9px] tracking-[0.24em] text-[#A39A8B] uppercase hover:text-[#E7D095]"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  {items.length === 0 && contextLabel ? (
                    <p className="font-editorial text-lg text-[#E7D095]">{contextLabel}</p>
                  ) : (
                    <div className="max-h-44 space-y-3 overflow-y-auto pr-1">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3.5 border-b border-white/[0.06] pb-3 last:border-b-0 last:pb-0"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-11 w-11 shrink-0 border border-white/10 bg-black object-contain p-1"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-display text-xs tracking-[0.06em] text-[#F5F1E8]">
                              {item.name}
                            </p>
                            <p className="mt-0.5 font-mono text-[10px] text-[#A39A8B]">
                              {item.referenceCode} · {item.metal}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1.5 text-[#A39A8B]/70 transition-colors hover:text-[#E7D095]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <PrivateInquiryForm
                compact
                items={items}
                contextLabel={contextLabel}
                onCompleteReset={() => {
                  onClearItems();
                  onClose();
                }}
              />
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
