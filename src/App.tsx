import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { JBQ_PRODUCTS } from './data/products';
import type { JewelryProduct, ProductCategory } from './types/jewelry';
import { Navbar } from './components/Navbar';
import { ScrollRevealStage } from './components/ScrollRevealStage';
import { BoutiqueOrbitalSection } from '@/components/ui/scrolling-animation';
import { CelebsCollabSection } from './components/CelebsCollabSection';

const ViralReelsSection = lazy(() =>
  import('./components/ViralReelsSection').then((m) => ({ default: m.ViralReelsSection }))
);
const MaisonSection = lazy(() =>
  import('./components/MaisonSection').then((m) => ({ default: m.MaisonSection }))
);
const JbqWordmarkFooter = lazy(() =>
  import('./components/JbqWordmarkFooter').then((m) => ({ default: m.JbqWordmarkFooter }))
);
const CelebsPage = lazy(() =>
  import('./components/CelebsPage').then((m) => ({ default: m.CelebsPage }))
);
const QueeniePage = lazy(() =>
  import('./components/QueeniePage').then((m) => ({ default: m.QueeniePage }))
);
const BoutiqueArchivePage = lazy(() =>
  import('./components/BoutiqueArchivePage').then((m) => ({ default: m.BoutiqueArchivePage }))
);
const ExclusiveRangePage = lazy(() =>
  import('./components/ExclusiveRangePage').then((m) => ({ default: m.ExclusiveRangePage }))
);
const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }))
);
const InquiryDrawerModal = lazy(() =>
  import('./components/InquiryDrawerModal').then((m) => ({ default: m.InquiryDrawerModal }))
);

type ActiveRoute = 'home' | 'celebs' | 'boutique' | 'queenie' | 'exclusive';

function readRouteFromPath(): ActiveRoute {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/celebs' || path === '/celeb') return 'celebs';
  if (path === '/boutique' || path === '/archive') return 'boutique';
  if (path === '/queenie' || path === '/queenie-singh') return 'queenie';
  if (path === '/exclusive' || path === '/exclusive-range') return 'exclusive';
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

  useEffect(() => {
    const onPopState = () => {
      setRoute(readRouteFromPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((nextRoute: ActiveRoute) => {
    const targetPath =
      nextRoute === 'celebs'
        ? '/celebs'
        : nextRoute === 'boutique'
          ? '/boutique'
          : nextRoute === 'queenie'
            ? '/queenie'
            : nextRoute === 'exclusive'
              ? '/exclusive'
              : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    if (nextRoute === 'home') {
      setNavbarVisible(false);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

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

  const handleSelectCollectionArchive = useCallback(
    (collectionName: string) => {
      setSelectedCategory('All');
      setActiveCollection(collectionName);
      navigateTo('boutique');
    },
    [navigateTo]
  );

  const handleOpenArchiveAll = useCallback(() => {
    setSelectedCategory('All');
    setActiveCollection(null);
    navigateTo('boutique');
  }, [navigateTo]);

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
        ) : route === 'queenie' ? (
          <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <QueeniePage
              onBackHome={() => navigateTo('home')}
              onOpenCelebsPage={() => navigateTo('celebs')}
              onOpenArchivePage={handleOpenArchiveAll}
              onBookConsultation={handleOpenGeneralInquiry}
            />
          </Suspense>
        ) : route === 'exclusive' ? (
          <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <ExclusiveRangePage
              onBackHome={() => navigateTo('home')}
              onInspectProduct={setInspectedProduct}
              onInquireHouse={handleInquireLook}
              onInquireProduct={handleInquireProduct}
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
              onSelectCategory={handleSelectBoutiqueCategory}
              onSelectCollection={handleSelectCollectionArchive}
              onInquireTopic={handleInquireLook}
              onInspectProduct={setInspectedProduct}
              onOpenCelebsPage={() => navigateTo('celebs')}
              onOpenQueeniePage={() => navigateTo('queenie')}
              onOpenArchivePage={handleOpenArchiveAll}
              onOpenExclusiveRange={() => navigateTo('exclusive')}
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

              {/* Phase 6–8: JQ Viral Reels -> Queenie Singh Maison -> Wordmark Reveal Footer */}
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <ViralReelsSection
                  onInspectProduct={setInspectedProduct}
                  onInquireProduct={handleInquireProduct}
                />
                <MaisonSection
                  onBookAppointment={handleOpenGeneralInquiry}
                  onOpenQueeniePage={() => navigateTo('queenie')}
                />
                <JbqWordmarkFooter
                  onSelectCategory={handleSelectBoutiqueCategory}
                  onSelectCollection={handleSelectCollectionArchive}
                  onInquireTopic={handleInquireLook}
                  onOpenQueeniePage={() => navigateTo('queenie')}
                  onOpenCelebsPage={() => navigateTo('celebs')}
                />
              </Suspense>
            </main>
          </>
        )}

        {/* Modals & Private Client Concierge Drawer */}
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
