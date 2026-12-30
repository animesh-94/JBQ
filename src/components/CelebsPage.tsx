import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { JBQ_CELEBS } from '@/data/celebs';

interface CelebsPageProps {
  onBackHome: () => void;
  onInquireLook: (label: string) => void;
}

export function CelebsPage({ onBackHome, onInquireLook }: CelebsPageProps) {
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
            onClick={() => onInquireLook('Celebrity Archive — Private Styling Inquiry')}
            className="hidden border border-[#C9A85C]/65 bg-[#C9A85C]/10 px-5 py-2.5 text-[10px] font-medium tracking-[0.24em] text-[#F5E9C8] uppercase transition-colors hover:bg-[#C9A85C] hover:text-black sm:inline-flex"
          >
            Private Inquiry
          </button>
        </div>
      </header>

      {/* Editorial Page Header */}
      <section className="mx-auto max-w-[1440px] px-6 pt-36 pb-16 sm:px-10 sm:pt-44 sm:pb-20 lg:px-14">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-[10px] font-medium tracking-[0.42em] text-[#C9A85C] uppercase"
        >
          Jewels by Queenie · Celebrity Archive
        </motion.p>

        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-12 lg:flex-row lg:items-end">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="font-display text-4xl font-normal tracking-[0.1em] text-[#F5F1E8] sm:text-5xl lg:text-6xl"
          >
            CELEBS <span className="text-gold-foil">COLLAB</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="max-w-md font-editorial text-lg leading-relaxed text-[#A39A8B] sm:text-xl"
          >
            Icons of cinema, fashion, and global culture wearing signature Jewels by Queenie
            creations.
          </motion.p>
        </div>
      </section>

      {/* Staggered Luxury Celebrity Portrait Grid */}
      <section className="mx-auto max-w-[1440px] px-6 pb-32 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {JBQ_CELEBS.map((celeb, idx) => (
            <motion.article
              key={celeb.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-white/[0.08] bg-[#080706] transition-colors duration-500 group-hover:border-[#C9A85C]/50">
                <img
                  src={celeb.image}
                  alt={`${celeb.name} wearing Jewels by Queenie`}
                  loading={idx < 6 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-85" />
              </div>

              <div className="flex items-end justify-between gap-4 pt-5">
                <div className="min-w-0">
                  <h2 className="font-display text-lg tracking-[0.08em] text-[#F5F1E8] transition-colors group-hover:text-[#E7D095]">
                    {celeb.name}
                  </h2>
                  <p className="mt-1 font-editorial text-sm text-[#A39A8B]">{celeb.occasion}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onInquireLook(`Celebrity Look — ${celeb.name} (${celeb.occasion})`)}
                  className="inline-flex shrink-0 items-center gap-1 border-b border-[#C9A85C]/55 pb-0.5 text-[10px] font-medium tracking-[0.22em] text-[#E7D095] uppercase transition-colors hover:border-[#F5E9C8] hover:text-[#F5E9C8]"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
