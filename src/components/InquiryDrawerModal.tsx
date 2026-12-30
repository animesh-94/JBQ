import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Mail, MessageCircle, Send, Sparkles, Trash2, X } from 'lucide-react';
import type { InquiryFormData, JewelryProduct } from '../types/jewelry';
import { JBQ_CONTACT } from '../data/collections';

interface InquiryDrawerModalProps {
  isOpen: boolean;
  items: JewelryProduct[];
  contextLabel?: string | null;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearItems: () => void;
}

const CHANNELS: InquiryFormData['preferredChannel'][] = [
  'WhatsApp Concierge',
  'Private Phone Call',
  'Mumbai Boutique Appointment',
  'Private Video Viewing',
];

const INITIAL_FORM: InquiryFormData = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  preferredChannel: 'WhatsApp Concierge',
  preferredDate: '',
  notes: '',
};

export function InquiryDrawerModal({
  isOpen,
  items,
  contextLabel,
  onClose,
  onRemoveItem,
  onClearItems,
}: InquiryDrawerModalProps) {
  const [form, setForm] = useState<InquiryFormData>(INITIAL_FORM);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleClose = () => {
    setSubmittedRef(null);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`JBQ-2026-${randomCode}`);
  };

  const buildConciergeSummary = () => {
    const pieceLines =
      items.length > 0
        ? items.map((p) => `• ${p.name} (Ref: ${p.referenceCode})`).join('\n')
        : contextLabel
          ? `• ${contextLabel}`
          : '• Private Atelier Consultation';

    return [
      `Hello Jewels by Queenie Concierge,`,
      `I would like to raise a private inquiry${submittedRef ? ` (Ref: ${submittedRef})` : ''}:`,
      ``,
      `Selected Creations:`,
      pieceLines,
      ``,
      `Client Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      form.city ? `City: ${form.city}` : '',
      `Preferred Experience: ${form.preferredChannel}`,
      form.preferredDate ? `Preferred Date: ${form.preferredDate}` : '',
      form.notes ? `Notes: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const whatsappUrl = `https://wa.me/${JBQ_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    buildConciergeSummary()
  )}`;

  const mailtoUrl = `mailto:${JBQ_CONTACT.email}?subject=${encodeURIComponent(
    `Private Inquiry ${submittedRef || ''} — ${form.fullName}`
  )}&body=${encodeURIComponent(buildConciergeSummary())}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-[80] flex justify-end bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Private Client Inquiry Concierge"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col border-l border-[#C9A85C]/30 bg-[#080706] shadow-[-24px_0_80px_rgba(0,0,0,0.9)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#C9A85C]/20 px-6 py-5 sm:px-8">
              <div>
                <p className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.3em] text-[#C9A85C] uppercase">
                  <Sparkles className="h-3 w-3" />
                  JBQ Private Client Desk
                </p>
                <h2 className="mt-1 font-display text-xl tracking-[0.08em] text-[#F5F1E8]">
                  RAISE A PRIVATE INQUIRY
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close inquiry drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A85C]/30 text-[#E7D095] transition-colors hover:border-[#C9A85C] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {submittedRef ? (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A85C]/50 bg-[#C9A85C]/15 text-[#E7D095]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <p className="text-[11px] font-medium tracking-[0.3em] text-[#C9A85C] uppercase">
                    Inquiry Registered · {submittedRef}
                  </p>
                  <h3 className="mt-2 font-display text-2xl tracking-[0.06em] text-[#F5F1E8]">
                    Thank You, {form.fullName}
                  </h3>
                  <p className="mt-3 max-w-md font-editorial text-lg leading-relaxed text-[#C2B8A7]">
                    Our Jewels by Queenie Private Client Team has received your request and will
                    reach out personally via{' '}
                    <span className="text-[#E7D095]">{form.preferredChannel}</span> with private
                    pricing, carat details, and viewing availability.
                  </p>

                  {items.length > 0 && (
                    <div className="mt-6 w-full rounded-xl border border-[#C9A85C]/20 bg-black/70 p-4 text-left">
                      <p className="mb-2.5 text-[10px] tracking-[0.24em] text-[#C9A85C] uppercase">
                        Inquired Creations ({items.length})
                      </p>
                      <ul className="space-y-2 text-xs text-[#E7D095]">
                        {items.map((item) => (
                          <li key={item.id} className="flex items-center justify-between">
                            <span>{item.name}</span>
                            <span className="font-mono text-[10px] text-[#A39A8B]">
                              {item.referenceCode}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Instant Direct Concierge Handoff */}
                  <div className="mt-7 flex w-full flex-col gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="gold-shimmer-hover inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A5833B] via-[#D8B96E] to-[#B69244] px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-black uppercase"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Fast-Track via WhatsApp Concierge</span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C9A85C]/35 px-6 py-3 text-xs font-medium tracking-[0.2em] text-[#E7D095] uppercase transition-colors hover:border-[#C9A85C]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send Copy via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmittedRef(null);
                        onClearItems();
                        onClose();
                      }}
                      className="mt-2 text-[11px] tracking-[0.24em] text-[#A39A8B] uppercase hover:text-[#F5E9C8]"
                    >
                      Return to the Vault
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Selected Pieces Summary */}
                  <div className="mb-6 rounded-2xl border border-[#C9A85C]/20 bg-black/80 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[10px] font-medium tracking-[0.26em] text-[#C9A85C] uppercase">
                        {items.length > 0
                          ? `Selected Creations (${items.length})`
                          : contextLabel || 'Private Bespoke Consultation'}
                      </span>
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={onClearItems}
                          className="text-[10px] tracking-[0.18em] text-[#A39A8B] uppercase hover:text-[#E7D095]"
                        >
                          Clear All
                        </button>
                      )}
                    </div>

                    {items.length === 0 ? (
                      <p className="font-editorial text-base text-[#B9B0A0]">
                        {contextLabel
                          ? `Inquiring about ${contextLabel}. Our Mumbai specialists will curate relevant high-jewellery options for you.`
                          : 'Share your occasion or desired gemstones below, or shortlist any pieces from the lineup to inquire together.'}
                      </p>
                    ) : (
                      <div className="max-h-48 space-y-2.5 overflow-y-auto pr-1">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-3 rounded-xl border border-[#C9A85C]/15 bg-[#0D0B09] p-2.5"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-12 w-12 rounded-lg bg-black object-contain p-1"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-display text-xs tracking-[0.06em] text-[#F5F1E8]">
                                {item.name}
                              </p>
                              <p className="text-[10px] text-[#A39A8B]">
                                {item.referenceCode} · {item.metal}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="p-1.5 text-[#A39A8B] transition-colors hover:text-[#E7D095]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Inquiry Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[10px] font-medium tracking-[0.22em] text-[#E7D095] uppercase">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-[#C9A85C]/25 bg-black px-4 py-3 text-xs text-[#F5F1E8] placeholder-[#A39A8B]/50 outline-none focus:border-[#C9A85C]"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[10px] font-medium tracking-[0.22em] text-[#E7D095] uppercase">
                          Phone / WhatsApp *
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-xl border border-[#C9A85C]/25 bg-black px-4 py-3 text-xs text-[#F5F1E8] placeholder-[#A39A8B]/50 outline-none focus:border-[#C9A85C]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[10px] font-medium tracking-[0.22em] text-[#E7D095] uppercase">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-[#C9A85C]/25 bg-black px-4 py-3 text-xs text-[#F5F1E8] placeholder-[#A39A8B]/50 outline-none focus:border-[#C9A85C]"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[10px] font-medium tracking-[0.22em] text-[#E7D095] uppercase">
                          City / Country
                        </label>
                        <input
                          type="text"
                          value={form.city}
                          onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                          placeholder="Mumbai, London, Dubai..."
                          className="w-full rounded-xl border border-[#C9A85C]/25 bg-black px-4 py-3 text-xs text-[#F5F1E8] placeholder-[#A39A8B]/50 outline-none focus:border-[#C9A85C]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-[10px] font-medium tracking-[0.22em] text-[#E7D095] uppercase">
                        Preferred Consultation Method
                      </label>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {CHANNELS.map((channel) => {
                          const active = form.preferredChannel === channel;
                          return (
                            <button
                              key={channel}
                              type="button"
                              onClick={() =>
                                setForm((f) => ({ ...f, preferredChannel: channel }))
                              }
                              className={`rounded-xl border px-3.5 py-2.5 text-left text-[11px] transition-all ${
                                active
                                  ? 'border-[#C9A85C] bg-[#C9A85C]/15 font-medium text-[#F5E9C8]'
                                  : 'border-[#C9A85C]/20 bg-black text-[#A39A8B] hover:border-[#C9A85C]/45'
                              }`}
                            >
                              {channel}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[10px] font-medium tracking-[0.22em] text-[#E7D095] uppercase">
                        Preferred Date (Optional)
                      </label>
                      <input
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) => setForm((f) => ({ ...f, preferredDate: e.target.value }))}
                        className="w-full rounded-xl border border-[#C9A85C]/25 bg-black px-4 py-3 text-xs text-[#F5F1E8] outline-none focus:border-[#C9A85C]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[10px] font-medium tracking-[0.22em] text-[#E7D095] uppercase">
                        Bespoke Notes / Occasion
                      </label>
                      <textarea
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                        placeholder="Share ring size, custom gemstone preference, bridal timeline, or viewing questions..."
                        className="w-full resize-none rounded-xl border border-[#C9A85C]/25 bg-black px-4 py-3 text-xs text-[#F5F1E8] placeholder-[#A39A8B]/50 outline-none focus:border-[#C9A85C]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="gold-shimmer-hover mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#A5833B] via-[#D8B96E] to-[#B69244] px-6 py-4 text-xs font-semibold tracking-[0.24em] text-black uppercase transition-all hover:shadow-[0_0_32px_rgba(201,168,92,0.45)]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Submit Private Inquiry</span>
                    </button>

                    <p className="text-center text-[11px] font-light text-[#A39A8B]">
                      Strict confidentiality guaranteed · No online payment required
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
