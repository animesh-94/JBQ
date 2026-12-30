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
      className="relative flex min-h-screen w-full items-end overflow-hidden border-t border-white/[0.08] bg-black sm:items-center"
      aria-label="The Maison — Queenie Singh"
    >
      {/* Full-Bleed Queenie Singh Portrait Background */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/queenie-singh.jpg"
          alt="Queenie Singh — Founder of Jewels by Queenie"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[72%_0%] sm:object-[68%_0%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.68) 38%, rgba(0,0,0,0.16) 72%, rgba(0,0,0,0.42) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.02) 24%, rgba(0,0,0,0.14) 70%, rgba(0,0,0,0.95) 100%)',
          }}
        />
      </motion.div>

      {/* Minimal Editorial Typography Overlay */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-20 sm:px-12 sm:py-28 lg:px-16"
      >
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 text-[10px] font-medium tracking-[0.42em] text-[#C9A85C] uppercase"
          >
            The Maison
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl leading-[1.08] font-normal tracking-[0.12em] text-[#F5F1E8] sm:text-6xl lg:text-7xl"
          >
            QUEENIE
            <span className="mt-1 block text-gold-foil">SINGH</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="my-8 h-px w-24 origin-left bg-[#C9A85C]/70"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-xl italic leading-relaxed text-[#E7D095]/95 sm:text-2xl"
          >
            “Intricate craft, architectural symmetry, and undeniable glamour — hand-finished in
            Mumbai for over two decades.”
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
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

            <span className="text-[10px] font-light tracking-[0.34em] text-[#D5CBB8]/75 uppercase">
              Mumbai · London · Dubai
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
