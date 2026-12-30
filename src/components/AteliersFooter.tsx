import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { JBQ_ATELIERS, JBQ_CONTACT } from '../data/collections';

interface AteliersFooterProps {
  onOpenInquiry: () => void;
}

export function AteliersFooter({ onOpenInquiry }: AteliersFooterProps) {
  return (
    <footer
      id="ateliers"
      className="cv-auto relative border-t border-white/[0.08] bg-[#040404] pt-28 pb-14"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top Private Atelier Invitation */}
        <div className="mb-20 border border-[#C9A85C]/25 bg-black p-10 sm:p-14 lg:p-16">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="mb-3 text-[10px] font-medium tracking-[0.38em] text-[#C9A85C] uppercase">
                Private Salon Appointments
              </p>
              <h2 className="font-display text-3xl leading-tight font-normal tracking-[0.07em] text-[#F5F1E8] sm:text-4xl">
                EXPERIENCE <span className="text-gold-foil">JEWELS BY QUEENIE</span> IN PERSON
              </h2>
              <p className="mt-4 font-editorial text-lg leading-relaxed text-[#B9B0A0] sm:text-xl">
                Reserve a private one-on-one viewing at our Mumbai flagship salons or connect
                directly with our concierge team for bespoke commissions worldwide.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2.5 border border-[#C9A85C] bg-[#C9A85C] px-7 py-4 text-[11px] font-semibold tracking-[0.24em] text-black uppercase transition-colors hover:bg-[#E7D095]"
              >
                <span>Request Private Viewing</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={`https://wa.me/${JBQ_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 border border-white/20 px-7 py-4 text-[11px] font-medium tracking-[0.24em] text-[#E7D095] uppercase transition-colors hover:border-[#C9A85C] hover:text-[#F5E9C8]"
              >
                <MessageCircle className="h-4 w-4 text-[#C9A85C]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mumbai Boutiques Grid */}
        <div className="mb-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {JBQ_ATELIERS.map((atelier) => (
            <div
              key={atelier.name}
              className="border border-white/[0.08] bg-black p-7 transition-colors hover:border-[#C9A85C]/40"
            >
              <h3 className="mb-5 font-display text-sm tracking-[0.16em] text-[#E7D095] uppercase">
                {atelier.name}
              </h3>
              <ul className="space-y-3.5 text-xs font-light text-[#B9B0A0]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A85C]/80" strokeWidth={1.5} />
                  <span className="leading-relaxed">{atelier.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#C9A85C]/80" strokeWidth={1.5} />
                  <span>{atelier.hours}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#C9A85C]/80" strokeWidth={1.5} />
                  <a
                    href={`tel:${atelier.phone.replace(/\s+/g, '')}`}
                    className="transition-colors hover:text-[#F5E9C8]"
                  >
                    {atelier.phone}
                  </a>
                </li>
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Brand Footer */}
        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/[0.08] pt-10 md:flex-row">
          <img
            src="/images/jbq-logo.png"
            alt="Jewels by Queenie"
            loading="lazy"
            className="h-9 w-auto object-contain"
          />

          <div className="flex flex-wrap items-center justify-center gap-7 text-xs text-[#A39A8B]">
            <a
              href={`mailto:${JBQ_CONTACT.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#E7D095]"
            >
              <Mail className="h-3.5 w-3.5 text-[#C9A85C]" strokeWidth={1.5} />
              {JBQ_CONTACT.email}
            </a>
            <a
              href={`tel:${JBQ_CONTACT.phoneDisplay.replace(/\s+/g, '')}`}
              className="transition-colors hover:text-[#E7D095]"
            >
              {JBQ_CONTACT.phoneDisplay}
            </a>
            <a
              href={JBQ_CONTACT.instagram}
              target="_blank"
              rel="noreferrer"
              className="tracking-[0.22em] uppercase transition-colors hover:text-[#E7D095]"
            >
              Instagram
            </a>
          </div>

          <p className="text-[11px] font-light tracking-[0.15em] text-[#A39A8B]/70">
            © {new Date().getFullYear()} Jewels by Queenie. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
