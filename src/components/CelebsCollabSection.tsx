import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { JBQ_CELEB_IG_POST } from '@/data/celebs';

interface CelebsCollabSectionProps {
  onOpenCelebsPage: () => void;
}

export function CelebsCollabSection({ onOpenCelebsPage }: CelebsCollabSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['22px', '-22px']);

  return (
    <section
      id="celebs-collab"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-end overflow-hidden border-t border-white/[0.08] bg-black"
      aria-label="Celebs Collab"
    >
      {/* Full-Screen Editorial Celebrity Collab Background */}
      <motion.div
        style={{ scale: imageScale, y: imageY }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/celebs/collab-hero.jpg"
          alt="Jewels by Queenie — Celebrity Collaborations"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[center_28%] sm:object-[center_32%]"
        />
        {/* Clean bottom & left obsidian scrim so portrait, emerald ring & necklace glow vividly */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.12) 40%, rgba(0,0,0,0.72) 76%, rgba(0,0,0,0.96) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.22) 48%, rgba(0,0,0,0.18) 100%)',
          }}
        />
      </motion.div>

      {/* Bottom-Anchored Minimal Editorial Overlay */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-16 sm:px-12 sm:pb-24 lg:px-16"
      >
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
            className="mb-3 text-[10px] font-medium tracking-[0.44em] text-[#E7D095] uppercase"
          >
            Worn By Icons
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-normal tracking-[0.14em] text-[#F5F1E8] drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] sm:text-6xl lg:text-7xl"
          >
            CELEBS <span className="text-gold-foil">COLLAB</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="mt-4 max-w-md font-editorial text-xl leading-relaxed text-[#E5DDD0]/95 sm:text-2xl"
          >
            Discover the icons of cinema and couture adorned in Jewels by Queenie.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={onOpenCelebsPage}
              className="group inline-flex items-center gap-3.5 border border-[#C9A85C] bg-[#C9A85C] px-8 py-4 text-[11px] font-semibold tracking-[0.28em] text-black uppercase transition-all duration-300 hover:bg-[#E7D095]"
            >
              <span>Explore Celebrity Archive</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <a
              href={JBQ_CELEB_IG_POST}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border-b border-[#E7D095]/55 pb-1 text-[10px] font-medium tracking-[0.28em] text-[#F5E9C8] uppercase transition-colors hover:border-[#C9A85C] hover:text-[#C9A85C]"
            >
              <span>Instagram Feature</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
