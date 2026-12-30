import { useEffect } from 'react';
import { ArrowLeft, Bookmark } from 'lucide-react';
import type { JewelryProduct, ProductCategory } from '@/types/jewelry';
import { ProductLineup } from './ProductLineup';

interface BoutiqueArchivePageProps {
  products: JewelryProduct[];
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  activeCollectionFilter: string | null;
  onClearCollectionFilter: () => void;
  shortlistIds: Set<string>;
  shortlistCount: number;
  onToggleShortlist: (product: JewelryProduct) => void;
  onInspectProduct: (product: JewelryProduct) => void;
  onInquireProduct: (product: JewelryProduct) => void;
  onOpenShortlist: () => void;
  onBackHome: () => void;
}

export function BoutiqueArchivePage({
  products,
  selectedCategory,
  onSelectCategory,
  activeCollectionFilter,
  onClearCollectionFilter,
  shortlistIds,
  shortlistCount,
  onToggleShortlist,
  onInspectProduct,
  onInquireProduct,
  onOpenShortlist,
  onBackHome,
}: BoutiqueArchivePageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="min-h-screen bg-black text-[#F5F1E8]">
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
            onClick={onOpenShortlist}
            className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.24em] text-[#E7D095] uppercase transition-colors hover:text-[#F5E9C8]"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#C9A85C]" strokeWidth={1.5} />
            <span className="hidden sm:inline">Selection</span>
            {shortlistCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C9A85C] px-1 text-[9px] font-semibold text-black">
                {shortlistCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <div className="pt-[74px]">
        <ProductLineup
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
          activeCollectionFilter={activeCollectionFilter}
          onClearCollectionFilter={onClearCollectionFilter}
          shortlistIds={shortlistIds}
          onToggleShortlist={onToggleShortlist}
          onInspectProduct={onInspectProduct}
          onInquireProduct={onInquireProduct}
        />
      </div>
    </div>
  );
}
