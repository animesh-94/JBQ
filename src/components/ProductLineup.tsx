import { useDeferredValue, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bookmark, BookmarkCheck, Search, X } from 'lucide-react';
import type { JewelryProduct, ProductCategory } from '../types/jewelry';
import { PRODUCT_CATEGORIES } from '../data/products';
import { cn } from '../utils/cn';

interface ProductLineupProps {
  products: JewelryProduct[];
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  activeCollectionFilter: string | null;
  onClearCollectionFilter: () => void;
  shortlistIds: Set<string>;
  onToggleShortlist: (product: JewelryProduct) => void;
  onInspectProduct: (product: JewelryProduct) => void;
  onInquireProduct: (product: JewelryProduct) => void;
}

export function ProductLineup({
  products,
  selectedCategory,
  onSelectCategory,
  activeCollectionFilter,
  onClearCollectionFilter,
  shortlistIds,
  onToggleShortlist,
  onInspectProduct,
  onInquireProduct,
}: ProductLineupProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const deferredQuery = useDeferredValue(searchQuery);

  const filteredProducts = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return products.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (activeCollectionFilter && item.collection !== activeCollectionFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.collection.toLowerCase().includes(q) ||
        item.referenceCode.toLowerCase().includes(q) ||
        item.metal.toLowerCase().includes(q) ||
        item.gemstones.some((g) => g.toLowerCase().includes(q))
      );
    });
  }, [products, selectedCategory, activeCollectionFilter, deferredQuery]);

  return (
    <section
      id="creations"
      className="relative border-t border-white/[0.08] bg-black pt-28 pb-32 sm:pt-36 sm:pb-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Generously Spaced Editorial Section Header */}
        <div className="mb-14 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-[10px] font-medium tracking-[0.38em] text-[#C9A85C] uppercase">
              The Complete Archive
            </p>
            <h2 className="font-display text-3xl font-normal tracking-[0.08em] text-[#F5F1E8] sm:text-4xl lg:text-5xl">
              HAUTE JOAILLERIE <span className="text-gold-foil">LINEUP</span>
            </h2>
          </div>

          <p className="max-w-md font-editorial text-lg leading-relaxed text-[#A39A8B] sm:text-xl">
            Acquired strictly through private inquiry. Select any piece to examine provenance or
            connect directly with our Mumbai concierge.
          </p>
        </div>

        {/* Refined Editorial Underline Tabs + Quiet Search */}
        <div className="mb-14 flex flex-col gap-6 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex items-center gap-7 overflow-x-auto pb-1 lg:pb-0">
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={cn(
                    'relative shrink-0 pb-2 text-[11px] font-medium tracking-[0.24em] uppercase transition-colors duration-300',
                    active ? 'text-[#F5E9C8]' : 'text-[#A39A8B] hover:text-[#E7D095]'
                  )}
                >
                  {cat}
                  <span
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-px bg-[#C9A85C] transition-transform duration-300',
                      active ? 'scale-x-100' : 'scale-x-0'
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-0 h-3.5 w-3.5 -translate-y-1/2 text-[#C9A85C]/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search piece or reference..."
              aria-label="Search jewellery pieces"
              className="w-full border-b border-white/15 bg-transparent py-2 pr-7 pl-6 text-xs tracking-wide text-[#F5F1E8] placeholder-[#A39A8B]/55 outline-none transition-colors focus:border-[#C9A85C]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-0 -translate-y-1/2 text-[#A39A8B] hover:text-[#F5E9C8]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Active Collection Filter Indicator */}
        {activeCollectionFilter && (
          <div className="mb-10 flex items-center gap-3">
            <span className="text-[10px] tracking-[0.26em] text-[#A39A8B] uppercase">
              Collection:
            </span>
            <button
              type="button"
              onClick={onClearCollectionFilter}
              className="inline-flex items-center gap-2 border-b border-[#C9A85C] pb-0.5 text-[11px] font-medium tracking-[0.22em] text-[#F5E9C8] uppercase"
            >
              <span>{activeCollectionFilter}</span>
              <X className="h-3 w-3 text-[#C9A85C]" />
            </button>
          </div>
        )}

        {/* Generously Spaced Luxury Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="border border-white/10 py-24 text-center">
            <p className="font-display text-xl tracking-[0.1em] text-[#E7D095]">
              No matching creations in this view
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                setSearchQuery('');
                onClearCollectionFilter();
              }}
              className="mt-6 border border-[#C9A85C]/60 px-6 py-2.5 text-[11px] font-medium tracking-[0.24em] text-[#E7D095] uppercase transition-colors hover:bg-[#C9A85C] hover:text-black"
            >
              View All Creations
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const isShortlisted = shortlistIds.has(product.id);
                return (
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex flex-col"
                  >
                    {/* Pure Obsidian Jewelry Frame */}
                    <div
                      onClick={() => onInspectProduct(product)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onInspectProduct(product);
                        }
                      }}
                      className="relative flex aspect-[4/4.6] cursor-pointer items-center justify-center overflow-hidden border border-white/[0.08] bg-black p-8 transition-colors duration-500 group-hover:border-[#C9A85C]/45"
                    >
                      {/* Quiet Top-Right Shortlist Icon */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleShortlist(product);
                        }}
                        aria-label={
                          isShortlisted
                            ? `Remove ${product.name} from Selection`
                            : `Add ${product.name} to Selection`
                        }
                        className={cn(
                          'absolute top-4 right-4 z-20 p-1.5 transition-colors duration-300',
                          isShortlisted
                            ? 'text-[#E7D095]'
                            : 'text-[#A39A8B]/55 opacity-0 group-hover:opacity-100 hover:text-[#E7D095]'
                        )}
                      >
                        {isShortlisted ? (
                          <BookmarkCheck className="h-4 w-4" strokeWidth={1.6} />
                        ) : (
                          <Bookmark className="h-4 w-4" strokeWidth={1.5} />
                        )}
                      </button>

                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>

                    {/* Clean Editorial Caption Below Frame */}
                    <div className="flex flex-1 flex-col justify-between pt-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[9px] tracking-[0.24em] text-[#C9A85C]/80 uppercase">
                          <span>{product.collection}</span>
                          <span className="font-mono text-[#A39A8B]/75">
                            {product.referenceCode}
                          </span>
                        </div>

                        <h3
                          onClick={() => onInspectProduct(product)}
                          className="mt-2 cursor-pointer font-display text-[15px] leading-snug tracking-[0.06em] text-[#F5F1E8] transition-colors group-hover:text-[#E7D095]"
                        >
                          {product.name}
                        </h3>

                        <p className="mt-1 text-xs font-light text-[#A39A8B]">{product.metal}</p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3.5">
                        <span className="text-[9px] tracking-[0.22em] text-[#A39A8B]/80 uppercase">
                          Price on Request
                        </span>
                        <button
                          type="button"
                          onClick={() => onInquireProduct(product)}
                          className="border-b border-[#C9A85C]/55 pb-0.5 text-[10px] font-medium tracking-[0.24em] text-[#E7D095] uppercase transition-colors hover:border-[#F5E9C8] hover:text-[#F5E9C8]"
                        >
                          Inquire
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
