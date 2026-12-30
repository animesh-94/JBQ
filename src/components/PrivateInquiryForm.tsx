import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import type { InquiryFormData, JewelryProduct } from '@/types/jewelry';
import { JBQ_CONTACT } from '@/data/collections';
import { cn } from '@/utils/cn';

const CHANNELS: { value: InquiryFormData['preferredChannel']; label: string }[] = [
  { value: 'WhatsApp Concierge', label: 'WhatsApp' },
  { value: 'Private Phone Call', label: 'Phone Call' },
  { value: 'Mumbai Boutique Appointment', label: 'Mumbai Salon' },
  { value: 'Private Video Viewing', label: 'Video Viewing' },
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

interface PrivateInquiryFormProps {
  items?: JewelryProduct[];
  contextLabel?: string | null;
  onCompleteReset?: () => void;
  compact?: boolean;
}

export function PrivateInquiryForm({
  items = [],
  contextLabel,
  onCompleteReset,
  compact = false,
}: PrivateInquiryFormProps) {
  const [form, setForm] = useState<InquiryFormData>(INITIAL_FORM);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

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
      `Selection:`,
      pieceLines,
      ``,
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      form.city ? `City: ${form.city}` : '',
      `Preferred Channel: ${form.preferredChannel}`,
      form.notes ? `Notes: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  if (submittedRef) {
    const whatsappUrl = `https://wa.me/${JBQ_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      buildConciergeSummary()
    )}`;
    const mailtoUrl = `mailto:${JBQ_CONTACT.email}?subject=${encodeURIComponent(
      `Private Inquiry ${submittedRef} — ${form.fullName}`
    )}&body=${encodeURIComponent(buildConciergeSummary())}`;

    return (
      <div className="py-6">
        <div className="mb-6 inline-flex h-11 w-11 items-center justify-center border border-[#C9A85C]/60 text-[#E7D095]">
          <Check className="h-5 w-5" strokeWidth={1.5} />
        </div>

        <p className="text-[10px] font-medium tracking-[0.34em] text-[#C9A85C] uppercase">
          Reference · {submittedRef}
        </p>

        <h3 className="mt-2 font-display text-2xl font-normal tracking-[0.08em] text-[#F5F1E8]">
          Thank You, {form.fullName}
        </h3>

        <p className="mt-3 max-w-md font-editorial text-lg leading-relaxed text-[#C2B8A7]">
          Our Mumbai Private Client Team has received your request and will reach out personally
          via <span className="text-[#E7D095]">{form.preferredChannel}</span>.
        </p>

        {items.length > 0 && (
          <div className="mt-6 border-y border-white/10 py-4">
            <p className="mb-2.5 text-[9px] tracking-[0.28em] text-[#C9A85C] uppercase">
              Inquired Pieces ({items.length})
            </p>
            <ul className="space-y-1.5 text-xs text-[#E7D095]">
              {items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-4">
                  <span>{item.name}</span>
                  <span className="font-mono text-[10px] text-[#A39A8B]">
                    {item.referenceCode}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 border border-[#C9A85C] bg-[#C9A85C] px-6 py-3.5 text-[10px] font-semibold tracking-[0.24em] text-black uppercase transition-colors hover:bg-[#E7D095]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Continue on WhatsApp</span>
          </a>

          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 border border-white/20 px-5 py-3.5 text-[10px] font-medium tracking-[0.24em] text-[#E7D095] uppercase transition-colors hover:border-[#C9A85C]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email Copy</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_FORM);
            setSubmittedRef(null);
            onCompleteReset?.();
          }}
          className="mt-7 border-b border-white/25 pb-0.5 text-[10px] tracking-[0.26em] text-[#A39A8B] uppercase transition-colors hover:border-[#E7D095] hover:text-[#F5E9C8]"
        >
          New Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-7', compact && 'space-y-6')}>
      {/* Name & Phone */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <label className="block text-[9px] font-medium tracking-[0.3em] text-[#C9A85C]/90 uppercase">
            Full Name *
          </label>
          <input
            required
            type="text"
            value={form.fullName}
            onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
            placeholder="Your full name"
            className="mt-1.5 w-full border-b border-white/15 bg-transparent py-2.5 text-sm font-light text-[#F5F1E8] placeholder-[#A39A8B]/45 outline-none transition-colors focus:border-[#C9A85C]"
          />
        </div>

        <div>
          <label className="block text-[9px] font-medium tracking-[0.3em] text-[#C9A85C]/90 uppercase">
            Phone / WhatsApp *
          </label>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full border-b border-white/15 bg-transparent py-2.5 text-sm font-light text-[#F5F1E8] placeholder-[#A39A8B]/45 outline-none transition-colors focus:border-[#C9A85C]"
          />
        </div>
      </div>

      {/* Email & City */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <label className="block text-[9px] font-medium tracking-[0.3em] text-[#C9A85C]/90 uppercase">
            Email Address *
          </label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="name@domain.com"
            className="mt-1.5 w-full border-b border-white/15 bg-transparent py-2.5 text-sm font-light text-[#F5F1E8] placeholder-[#A39A8B]/45 outline-none transition-colors focus:border-[#C9A85C]"
          />
        </div>

        <div>
          <label className="block text-[9px] font-medium tracking-[0.3em] text-[#C9A85C]/90 uppercase">
            City
          </label>
          <input
            type="text"
            value={form.city}
            onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
            placeholder="Mumbai, London, Dubai"
            className="mt-1.5 w-full border-b border-white/15 bg-transparent py-2.5 text-sm font-light text-[#F5F1E8] placeholder-[#A39A8B]/45 outline-none transition-colors focus:border-[#C9A85C]"
          />
        </div>
      </div>

      {/* Preferred Channel — Clean Editorial Underline Tabs */}
      <div>
        <span className="block text-[9px] font-medium tracking-[0.3em] text-[#C9A85C]/90 uppercase">
          Preferred Channel
        </span>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3 border-b border-white/10 pb-3">
          {CHANNELS.map((ch) => {
            const active = form.preferredChannel === ch.value;
            return (
              <button
                key={ch.value}
                type="button"
                onClick={() => setForm((f) => ({ ...f, preferredChannel: ch.value }))}
                className={cn(
                  'relative pb-1 text-[11px] tracking-[0.2em] uppercase transition-colors',
                  active
                    ? 'font-medium text-[#F5E9C8]'
                    : 'font-light text-[#A39A8B] hover:text-[#E7D095]'
                )}
              >
                {ch.label}
                <span
                  className={cn(
                    'absolute inset-x-0 -bottom-[13px] h-px bg-[#C9A85C] transition-transform duration-300',
                    active ? 'scale-x-100' : 'scale-x-0'
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-[9px] font-medium tracking-[0.3em] text-[#C9A85C]/90 uppercase">
          Creation or Occasion Notes
        </label>
        <textarea
          rows={2}
          value={form.notes}
          onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          placeholder="Desired piece, gemstones, bespoke sizing, or preferred viewing time..."
          className="mt-1.5 w-full resize-none border-b border-white/15 bg-transparent py-2.5 text-sm font-light text-[#F5F1E8] placeholder-[#A39A8B]/45 outline-none transition-colors focus:border-[#C9A85C]"
        />
      </div>

      {/* Submit Row */}
      <div className="flex flex-wrap items-center justify-between gap-5 pt-2">
        <button
          type="submit"
          className="group inline-flex items-center gap-3 border border-[#C9A85C] bg-[#C9A85C] px-8 py-4 text-[10px] font-semibold tracking-[0.28em] text-black uppercase transition-colors hover:bg-[#E7D095]"
        >
          <span>Submit Private Inquiry</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        <span className="text-[10px] font-light tracking-[0.2em] text-[#A39A8B]/75 uppercase">
          Strict Confidentiality
        </span>
      </div>
    </form>
  );
}
