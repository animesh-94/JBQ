import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface MaisonSectionProps {
  onBookAppointment: () => void;
}

export function MaisonSection({ onBookAppointment }: MaisonSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Gentle depth motion without ever clipping Queenie's head or portrait
  const portraitScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1.02, 0.99]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['18px', '-18px']);

  return (
    <section
      id="maison"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden border-t border-white/[0.08] bg-black px-5 pt-28 pb-24 sm:px-10 sm:pt-32 sm:pb-28"
      aria-label="The Maison — Queenie Singh"
    >
      {/* Subtle deep crimson-velvet ambient backdrop matching her portrait tone */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 42%, rgba(92, 22, 24, 0.55) 0%, rgba(16, 4, 5, 0.35) 52%, rgba(0, 0, 0, 1) 82%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center">
        {/* Eyebrow cleanly above Queenie Singh */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mb-8 text-center text-[10px] font-medium tracking-[0.46em] text-[#C9A85C] uppercase"
        >
          The Maison · Founder &amp; Creative Director
        </motion.p>

        {/* Centerpiece Full Uncropped Queenie Singh Portrait — 100% Visible Head to Cuff */}
        <motion.div
          style={{ scale: portraitScale, y: portraitY }}
          className="relative w-full max-w-[1120px] overflow-hidden will-change-transform"
        >
          <img
            src="/images/queenie-singh.jpg"
            alt="Queenie Singh — Founder of Jewels by Queenie"
            loading="lazy"
            decoding="async"
            className="block h-auto w-full object-contain"
          />

          {/* Seamless feathered edge vignette melting all 4 sides naturally into pure black */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0) 16%, rgba(0,0,0,0) 84%, rgba(0,0,0,0.92) 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 68%, rgba(0,0,0,0.98) 100%)',
            }}
          />
        </motion.div>

        {/* Minimal High-Impact Typography Anchored Gracefully Below Her Portrait */}
        <div className="relative z-20 -mt-10 flex max-w-2xl flex-col items-center text-center sm:-mt-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl leading-none font-normal tracking-[0.18em] text-[#F5F1E8] drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)] sm:text-6xl lg:text-7xl"
          >
            QUEENIE <span className="text-gold-foil">SINGH</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="my-6 h-px w-20 bg-[#C9A85C]/70"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-editorial text-xl italic leading-relaxed text-[#E7D095]/95 sm:text-2xl"
          >
            “Intricate craft, architectural symmetry, and undeniable glamour — hand-finished in
            Mumbai for over two decades.”
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-8"
          >
            <button
              type="button"
              onClick={onBookAppointment}
              className="inline-flex items-center gap-3 border border-[#C9A85C]/80 bg-[#C9A85C]/12 px-8 py-3.5 text-[10px] font-medium tracking-[0.28em] text-[#F5E9C8] uppercase transition-all duration-300 hover:bg-[#C9A85C] hover:text-black"
            >
              <span>Private Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <span className="text-[10px] font-light tracking-[0.36em] text-[#D5CBB8]/75 uppercase">
              Mumbai · London · Dubai
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
