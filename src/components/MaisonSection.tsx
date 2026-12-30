import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface MaisonSectionProps {
  onBookAppointment: () => void;
  onOpenQueeniePage: () => void;
}

export function MaisonSection({
  onBookAppointment,
  onOpenQueeniePage,
}: MaisonSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.0]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '3%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['22px', '-22px']);

  return (
    <section
      id="maison"
      ref={sectionRef}
      className="relative z-[1] flex min-h-screen w-full items-end overflow-x-clip border-t border-white/[0.08] bg-black sm:items-center"
      aria-label="The Maison — Queenie Singh"
    >
      {/* Full-Bleed Queenie Singh Portrait Extending Gracefully Into the Footer */}
      <motion.div
        style={{
          scale: bgScale,
          y: bgY,
          maskImage:
            'linear-gradient(to bottom, black 0%, black 60%, rgba(0,0,0,0.72) 76%, rgba(0,0,0,0.24) 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, black 60%, rgba(0,0,0,0.72) 76%, rgba(0,0,0,0.24) 90%, transparent 100%)',
        }}
        className="pointer-events-none absolute inset-x-0 top-0 bottom-[-200px] z-0 origin-top will-change-transform sm:bottom-[-280px] lg:bottom-[-340px]"
      >
        <img
          src="/images/queenie-singh-extended.jpg"
          alt="Queenie Singh — Founder of Jewels by Queenie"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[70%_0%] sm:object-[64%_0%]"
        />
        {/* Left-to-right editorial vignette for quote legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.68) 38%, rgba(0,0,0,0.12) 72%, rgba(0,0,0,0.36) 100%)',
          }}
        />
        {/* Smooth top-to-bottom obsidian dissolution across the footer boundary */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.02) 22%, rgba(0,0,0,0.08) 58%, rgba(0,0,0,0.58) 78%, rgba(0,0,0,0.92) 92%, #000000 100%)',
          }}
        />
      </motion.div>

      {/* Minimal Editorial Quote Overlay */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-20 sm:px-12 sm:py-28 lg:px-16"
      >
        <div className="max-w-xl">
          <motion.blockquote
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-4xl italic leading-[1.2] font-light tracking-wide text-[#F5F1E8] sm:text-5xl lg:text-6xl"
          >
            “Every piece I make is
            <span className="block">a style statement”</span>
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-editorial text-3xl italic font-normal tracking-wider text-gold-foil sm:text-4xl"
          >
            Queenie
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-8"
          >
            <button
              type="button"
              onClick={onBookAppointment}
              className="inline-flex items-center gap-3 border border-[#C9A85C]/75 bg-black/45 px-7 py-3.5 text-[10px] font-medium tracking-[0.28em] text-[#F5E9C8] uppercase backdrop-blur-md transition-all duration-300 hover:bg-[#C9A85C] hover:text-black"
            >
              <span>Private Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onOpenQueeniePage}
              className="inline-flex items-center gap-2 border-b border-[#E7D095]/55 pb-1 text-[10px] font-medium tracking-[0.28em] text-[#E7D095] uppercase transition-colors hover:border-[#C9A85C] hover:text-[#F5E9C8]"
            >
              <span>Her Story</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
