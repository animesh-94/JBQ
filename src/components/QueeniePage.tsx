import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { JBQ_ATELIERS, JBQ_NOTABLE_PATRONS, JBQ_PRESS_PUBLICATIONS } from '@/data/collections';

interface QueeniePageProps {
  onBackHome: () => void;
  onOpenCelebsPage: () => void;
  onOpenArchivePage: () => void;
  onBookConsultation: () => void;
}

const CHAPTERS = [
  {
    number: '01',
    title: 'Mathematician to Miss India',
    body: 'Before founding her eponymous jewellery maison, Queenie Singh earned a degree in Mathematics from Lady Shri Ram College and a Master’s in Operations Research — then captivated the fashion world by winning the Miss India crown and walking international runways.',
  },
  {
    number: '02',
    title: 'The Birth of Jewels by Queenie',
    body: 'Her fascination with gemstones began in her teens, investing early modelling earnings into rare stones and working closely alongside master karigars in Delhi and Mumbai. That intimate craft blossomed into an internationally acclaimed haute joaillerie house spanning over two decades.',
  },
  {
    number: '03',
    title: 'Geometry Meets Untamed Fire',
    body: 'Guided by a mathematician’s eye for Art Deco symmetry and a couturier’s instinct for drama, Queenie’s signature collections — Fire & Ice, Cleopatra, Animalia, Vasuki, and Emerald — unite bold architectural lines with fluid, luminous gemstones.',
  },
  {
    number: '04',
    title: 'Global Muse & Entrepreneur',
    body: 'From Mumbai and London to Dubai, Hong Kong, and New York, her creations have adorned global icons and royalty alike. Beyond fine jewellery, she is celebrated as an entrepreneur and co-founder of clean-beauty label BiE (Beauty by Ecosystem).',
  },
];

export function QueeniePage({
  onBackHome,
  onOpenCelebsPage,
  onOpenArchivePage,
  onBookConsultation,
}: QueeniePageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="min-h-screen bg-black text-[#F5F1E8]">
      {/* Fixed Minimal Top Bar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-black/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.28em] text-[#E7D095] uppercase transition-colors hover:text-[#F5E9C8]"
          >
            <ArrowLeft className="h-4 w-4 text-[#C9A85C]" />
            <span>Back to Maison</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            aria-label="Jewels by Queenie Home"
            className="focus:outline-none"
          >
            <img
              src="/images/jbq-logo.png"
              alt="Jewels by Queenie"
              className="h-9 w-auto object-contain"
            />
          </button>

          <button
            type="button"
            onClick={onBookConsultation}
            className="hidden border border-[#C9A85C]/65 bg-[#C9A85C]/10 px-5 py-2.5 text-[10px] font-medium tracking-[0.24em] text-[#F5E9C8] uppercase transition-colors hover:bg-[#C9A85C] hover:text-black sm:inline-flex"
          >
            Private Consultation
          </button>
        </div>
      </header>

      {/* Centerpiece Hero — Queenie Singh Portrait as the Undeniable Center */}
      <section className="relative overflow-hidden px-6 pt-32 pb-20 sm:px-10 sm:pt-36 lg:px-14">
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-45"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 42%, rgba(92, 22, 24, 0.55) 0%, rgba(0, 0, 0, 1) 80%)',
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mb-6 text-[10px] font-medium tracking-[0.44em] text-[#C9A85C] uppercase"
          >
            Founder · Creative Director · Style Icon
          </motion.p>

          {/* Full Uncropped Centered Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[1040px] overflow-hidden"
          >
            <img
              src="/images/queenie-singh.jpg"
              alt="Queenie Singh"
              className="block h-auto w-full object-contain"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 16%, rgba(0,0,0,0) 84%, rgba(0,0,0,1) 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 68%, rgba(0,0,0,1) 100%)',
              }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="-mt-8 font-display text-4xl font-normal tracking-[0.18em] text-[#F5F1E8] sm:-mt-14 sm:text-6xl lg:text-7xl"
          >
            QUEENIE <span className="text-gold-foil">SINGH</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-6 max-w-2xl font-editorial text-xl italic leading-relaxed text-[#E7D095]/95 sm:text-2xl"
          >
            “Jewellery is not merely an ornament — it is architecture for the body, merging
            mathematical precision with the untamed fire of rare gemstones.”
          </motion.p>
        </div>
      </section>

      {/* Editorial Story Chapters */}
      <section className="mx-auto max-w-[1200px] border-t border-white/[0.08] px-6 py-24 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {CHAPTERS.map((ch, idx) => (
            <motion.article
              key={ch.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: (idx % 2) * 0.1 }}
              className="border-t border-[#C9A85C]/30 pt-6"
            >
              <span className="font-mono text-[10px] tracking-[0.28em] text-[#C9A85C]">
                {ch.number}
              </span>
              <h2 className="mt-2 font-display text-2xl font-normal tracking-[0.08em] text-[#F5F1E8]">
                {ch.title}
              </h2>
              <p className="mt-4 text-sm leading-7 font-light text-[#B9B0A0] sm:text-[15px]">
                {ch.body}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Global Icons & Press Tribute */}
      <section className="border-y border-white/[0.08] bg-[#050505] py-20">
        <div className="mx-auto max-w-[1200px] px-6 text-center sm:px-10 lg:px-14">
          <p className="mb-4 text-[10px] font-medium tracking-[0.4em] text-[#C9A85C] uppercase">
            Global Patrons &amp; Admirers
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {JBQ_NOTABLE_PATRONS.map((name) => (
              <span key={name} className="font-editorial text-xl text-[#E7D095]/90 sm:text-2xl">
                {name}
              </span>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 border-t border-white/[0.08] pt-10">
            {JBQ_PRESS_PUBLICATIONS.map((pub) => (
              <span
                key={pub}
                className="font-display text-[11px] tracking-[0.3em] text-[#A39A8B]/75 uppercase"
              >
                {pub}
              </span>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={onOpenCelebsPage}
              className="inline-flex items-center gap-2.5 border border-[#C9A85C] bg-[#C9A85C] px-7 py-3.5 text-[10px] font-semibold tracking-[0.26em] text-black uppercase transition-colors hover:bg-[#E7D095]"
            >
              <span>Explore Celebs Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenArchivePage}
              className="inline-flex items-center gap-2.5 border border-white/20 px-7 py-3.5 text-[10px] font-medium tracking-[0.26em] text-[#F5E9C8] uppercase transition-colors hover:border-[#C9A85C]"
            >
              <span>Browse Creations</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Mumbai Salons Strip */}
      <footer className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {JBQ_ATELIERS.map((atelier) => (
            <div key={atelier.name}>
              <h3 className="font-display text-xs tracking-[0.2em] text-[#E7D095] uppercase">
                {atelier.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed font-light text-[#A39A8B]">
                {atelier.address}
              </p>
              <p className="mt-1 text-xs font-light text-[#C9A85C]/80">{atelier.phone}</p>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
