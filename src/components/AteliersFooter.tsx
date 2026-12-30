import { Mail, MessageCircle } from 'lucide-react';
import { JBQ_CONTACT } from '@/data/collections';

export function AteliersFooter() {
  return (
    <footer
      id="ateliers"
      className="cv-auto relative border-t border-white/[0.08] bg-black py-12"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-6 sm:px-10 md:flex-row lg:px-14">
        <img
          src="/images/jbq-logo.png"
          alt="Jewels by Queenie"
          loading="lazy"
          className="h-9 w-auto object-contain"
        />

        <div className="flex flex-wrap items-center justify-center gap-7 text-xs text-[#A39A8B]">
          <a
            href={`https://wa.me/${JBQ_CONTACT.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#E7D095]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#C9A85C]" strokeWidth={1.5} />
            WhatsApp Desk
          </a>
          <a
            href={`mailto:${JBQ_CONTACT.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-[#E7D095]"
          >
            <Mail className="h-3.5 w-3.5 text-[#C9A85C]" strokeWidth={1.5} />
            {JBQ_CONTACT.email}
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
    </footer>
  );
}
