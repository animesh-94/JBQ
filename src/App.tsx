import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { JBQ_PRODUCTS } from './data/products';
import type { JewelryProduct, ProductCategory } from './types/jewelry';
import { Navbar } from './components/Navbar';
import { ScrollRevealStage } from './components/ScrollRevealStage';
import { BoutiqueOrbitalSection } from '@/components/ui/scrolling-animation';
import { CelebsCollabSection } from './components/CelebsCollabSection';

const MaisonSection = lazy(() =>
  import('./components/MaisonSection').then((m) => ({ default: m.MaisonSection }))
);
const AteliersFooter = lazy(() =>
  import('./components/AteliersFooter').then((m) => ({ default: m.AteliersFooter }))
);
const CelebsPage = lazy(() =>
  import('./components/CelebsPage').then((m) => ({ default: m.CelebsPage }))
);
const BoutiqueArchivePage = lazy(() =>
  import('./components/BoutiqueArchivePage').then((m) => ({ default: m.BoutiqueArchivePage }))
);
const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }))
);
const InquiryDrawerModal = lazy(() =>
  import('./components/InquiryDrawerModal').then((m) => ({ default: m.InquiryDrawerModal }))
);

type ActiveRoute = 'home' | 'celebs' | 'boutique';

function readRouteFromPath(): ActiveRoute {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/celebs' || path === '/celeb') return 'celebs';
  if (path === '/boutique' || path === '/archive') return 'boutique';
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<ActiveRoute>(() => readRouteFromPath());
  const [navbarVisible, setNavbarVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [activeCollection, setActiveCollection] = useState<string | null>(null);
  const [inspectedProduct, setInspectedProduct] = useState<JewelryProduct | null>(null);
  const [shortlist, setShortlist] = useState<JewelryProduct[]>([]);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState<string | null>(null);

  // Sync browser Back/Forward navigation cleanly
  useEffect(() => {
    const onPopState = () => {
      setRoute(readRouteFromPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((nextRoute: ActiveRoute) => {
    const targetPath =
      nextRoute === 'celebs' ? '/celebs' : nextRoute === 'boutique' ? '/boutique' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    if (nextRoute === 'home') {
      setNavbarVisible(false);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  // Silky momentum scroll via Lenis
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [route]);

  const shortlistIds = useMemo(() => new Set(shortlist.map((p) => p.id)), [shortlist]);

  const handleAnimationComplete = useCallback((completed: boolean) => {
    setNavbarVisible(completed);
  }, []);

  const handleInquireLook = useCallback((lookTitle: string) => {
    setInquiryContext(lookTitle);
    setInquiryOpen(true);
  }, []);

  const handleToggleShortlist = useCallback((product: JewelryProduct) => {
    setShortlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists ? prev.filter((p) => p.id !== product.id) : [...prev, product];
    });
  }, []);

  const handleInquireProduct = useCallback((product: JewelryProduct) => {
    setInspectedProduct(null);
    setShortlist((prev) => (prev.some((p) => p.id === product.id) ? prev : [...prev, product]));
    setInquiryContext(null);
    setInquiryOpen(true);
  }, []);

  const handleSelectBoutiqueCategory = useCallback(
    (category: ProductCategory) => {
      setActiveCollection(null);
      setSelectedCategory(category);
      navigateTo('boutique');
    },
    [navigateTo]
  );

  const handleOpenGeneralInquiry = useCallback(() => {
    setInquiryContext(null);
    setInquiryOpen(true);
  }, []);

  const handleRemoveFromShortlist = useCallback((id: string) => {
    setShortlist((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleClearShortlist = useCallback(() => {
    setShortlist([]);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black text-[#F5F1E8]">
        {route === 'celebs' ? (
          <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <CelebsPage
              onBackHome={() => navigateTo('home')}
              onInquireLook={handleInquireLook}
            />
          </Suspense>
        ) : route === 'boutique' ? (
          <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <BoutiqueArchivePage
              products={JBQ_PRODUCTS}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              activeCollectionFilter={activeCollection}
              onClearCollectionFilter={() => setActiveCollection(null)}
              shortlistIds={shortlistIds}
              shortlistCount={shortlist.length}
              onToggleShortlist={handleToggleShortlist}
              onInspectProduct={setInspectedProduct}
              onInquireProduct={handleInquireProduct}
              onOpenShortlist={handleOpenGeneralInquiry}
              onBackHome={() => navigateTo('home')}
            />
          </Suspense>
        ) : (
          <>
            {/* Navbar sits ONLY after the 3D scroll-to-screen reveal animation completes */}
            <Navbar
              visible={navbarVisible}
              shortlistCount={shortlist.length}
              onOpenShortlist={handleOpenGeneralInquiry}
              onOpenGeneralInquiry={handleOpenGeneralInquiry}
              onOpenCelebsPage={() => navigateTo('celebs')}
              onOpenArchivePage={() => {
                setSelectedCategory('All');
                setActiveCollection(null);
                navigateTo('boutique');
              }}
            />

            <main>
              {/* Phase 1–3: Transparent JQ Logo -> Hero Video + 3D Pop-Up Reels Gallery */}
              <ScrollRevealStage
                onAnimationComplete={handleAnimationComplete}
                onInquireLook={handleInquireLook}
              />

              {/* Phase 4: Minimalist Large-Scale Orbital Boutique Collection */}
              <BoutiqueOrbitalSection onSelectCategory={handleSelectBoutiqueCategory} />

              {/* Phase 5: Full-Bleed Celebs Collab Leading to Dedicated /celebs Archive Page */}
              <CelebsCollabSection onOpenCelebsPage={() => navigateTo('celebs')} />

              {/* Phase 6–7: Queenie Singh Centerpiece Maison -> Ateliers */}
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <MaisonSection onBookAppointment={handleOpenGeneralInquiry} />
                <AteliersFooter onOpenInquiry={handleOpenGeneralInquiry} />
              </Suspense>
            </main>
          </>
        )}

        {/* Modals & Private Client Concierge Drawer (available across all pages) */}
        <Suspense fallback={null}>
          <ProductDetailModal
            product={inspectedProduct}
            isShortlisted={inspectedProduct ? shortlistIds.has(inspectedProduct.id) : false}
            onClose={() => setInspectedProduct(null)}
            onToggleShortlist={handleToggleShortlist}
            onRaiseInquiry={handleInquireProduct}
          />

          <InquiryDrawerModal
            isOpen={inquiryOpen}
            items={shortlist}
            contextLabel={inquiryContext}
            onClose={() => setInquiryOpen(false)}
            onRemoveItem={handleRemoveFromShortlist}
            onClearItems={handleClearShortlist}
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
