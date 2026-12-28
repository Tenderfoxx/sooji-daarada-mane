import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowLeft, Check } from 'lucide-react';
import { COLLECTIONS, CollectionSlug, PRODUCTS, Product } from './data/catalog';
import { PolicyDoc } from './data/editorial';
import { ActivePage, Navbar } from './components/Navbar';
import { HeroCinema } from './components/HeroCinema';
import { MaisonManifesto } from './components/MaisonManifesto';
import { ShopNowShowcase } from './components/ShopNowShowcase';
import { KasutiShowcase } from './components/KasutiShowcase';
import { StitchAnatomy } from './components/StitchAnatomy';
import { ArtisanStory } from './components/ArtisanStory';
import { PatronVoices } from './components/PatronVoices';
import { JournalSection } from './components/JournalSection';
import { WhatsNewRail } from './components/WhatsNewRail';
import { BoutiqueCatalog, PriceBand } from './components/BoutiqueCatalog';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { PolicyModal, TradeModal } from './components/TradePolicyModals';
import { ConciergeWidget } from './components/ConciergeWidget';
import { FloatingBagBar } from './components/FloatingBagBar';
import { CookieBanner } from './components/CookieBanner';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_BAG_KEY = 'sdm_atelier_bag_v1';
const STORAGE_WISHLIST_KEY = 'sdm_atelier_wishlist_v1';
const VALID_SLUGS: CollectionSlug[] = [
  'all',
  'lambani-sarees',
  'kasuti-sarees',
  'ilkal-heritage',
  'blouses-suits',
  'jewelry-potlis',
];

function parseHashRoute(): { page: ActivePage; collection: CollectionSlug } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash === 'shop' || hash.startsWith('shop/')) {
    const maybeSlug = hash.split('/')[1] as CollectionSlug | undefined;
    if (maybeSlug && VALID_SLUGS.includes(maybeSlug)) {
      return { page: 'shop', collection: maybeSlug };
    }
    return { page: 'shop', collection: 'all' };
  }
  return { page: 'home', collection: 'all' };
}

function loadSavedBag(): BagItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_BAG_KEY);
    if (!raw) return [];
    const parsed: { id: string; quantity: number }[] = JSON.parse(raw);
    return parsed
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        return product ? { product, quantity: Math.max(1, entry.quantity) } : null;
      })
      .filter((x): x is BagItem => Boolean(x));
  } catch {
    return [];
  }
}

function loadSavedWishlist(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const initialRoute = parseHashRoute();

  const [activePage, setActivePage] = useState<ActivePage>(initialRoute.page);
  const [activeCollection, setActiveCollection] = useState<CollectionSlug>(initialRoute.collection);
  const [priceBand, setPriceBand] = useState<PriceBand>('all');
  const [bagItems, setBagItems] = useState<BagItem[]>(loadSavedBag);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadSavedWishlist);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTab, setSearchTab] = useState<'search' | 'wishlist'>('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [tradeOpen, setTradeOpen] = useState(false);
  const [policyModalId, setPolicyModalId] = useState<PolicyDoc['id'] | 'track' | null>(null);
  const [journalModalOpen, setJournalModalOpen] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bagAddedNote, setBagAddedNote] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const bagNoteTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
  }, []);

  const showBagAdded = useCallback((message: string) => {
    setBagAddedNote(message);
    if (bagNoteTimerRef.current) window.clearTimeout(bagNoteTimerRef.current);
    bagNoteTimerRef.current = window.setTimeout(() => setBagAddedNote(null), 2400);
  }, []);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setActivePage(next.page);
      setActiveCollection(next.collection);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_BAG_KEY,
        JSON.stringify(bagItems.map((i) => ({ id: i.product.id, quantity: i.quantity })))
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  // Lenis + GSAP Ticker 1:1 Synchronization
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const anyOverlayOpen =
    Boolean(quickViewProduct) ||
    bagOpen ||
    searchOpen ||
    tradeOpen ||
    Boolean(policyModalId) ||
    journalModalOpen ||
    filterDrawerOpen;

  useEffect(() => {
    if (anyOverlayOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
  }, [anyOverlayOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchTab('search');
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToTarget = useCallback((selector: string) => {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -110, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollTopImmediate = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleChangeShopCollection = useCallback((slug: CollectionSlug) => {
    setActiveCollection(slug);
    const nextHash = slug === 'all' ? '#/shop' : `#/shop/${slug}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const handleEnterShop = useCallback(
    (slug: CollectionSlug = 'all') => {
      setActiveCollection(slug);
      setPriceBand('all');
      setActivePage('shop');
      const nextHash = slug === 'all' ? '#/shop' : `#/shop/${slug}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      scrollTopImmediate();
      window.setTimeout(() => ScrollTrigger.refresh(), 120);
    },
    [scrollTopImmediate]
  );

  const handleGoHome = useCallback(
    (sectionSelector?: string) => {
      const wasShop = activePage === 'shop';
      setActivePage('home');
      if (window.location.hash.startsWith('#/shop')) {
        window.history.pushState(null, '', '#/');
      }
      window.setTimeout(() => ScrollTrigger.refresh(), 120);
      if (!sectionSelector || sectionSelector === '#hero') {
        scrollTopImmediate();
        return;
      }
      if (wasShop) {
        window.setTimeout(() => scrollToTarget(sectionSelector), 90);
      } else {
        scrollToTarget(sectionSelector);
      }
    },
    [activePage, scrollToTarget, scrollTopImmediate]
  );

  const handleAddToBag = useCallback(
    (product: Product) => {
      setBagItems((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { product, quantity: 1 }];
      });
      showBagAdded('Added to your bag');
    },
    [showBagAdded]
  );

  const handleUpdateQty = useCallback((productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const handleRemoveFromBag = useCallback((productId: string) => {
    setBagItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const handleToggleWishlist = useCallback(
    (product: Product) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        showToast(
          exists ? `Removed “${product.name}” from Saved` : `Saved “${product.name}” to Wishlist`
        );
        return exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
      });
    },
    [showToast]
  );

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);
  const bagSubtotal = bagItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const hasFloatingBagBar = bagCount > 0 && !anyOverlayOpen;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F1EFE9] text-[#141413]">
      <Navbar
        activePage={activePage}
        bagCount={bagCount}
        bagSubtotal={bagSubtotal}
        wishlistCount={wishlistIds.length}
        onGoHome={handleGoHome}
        onEnterShop={handleEnterShop}
        onOpenSearch={(q = '') => {
          setSearchQuery(q);
          setSearchTab('search');
          setSearchOpen(true);
        }}
        onOpenWishlist={() => {
          setSearchTab('wishlist');
          setSearchOpen(true);
        }}
        onOpenBag={() => setBagOpen(true)}
        onOpenTrade={() => setTradeOpen(true)}
      />

      {activePage === 'home' ? (
        /* === SPACE 1: PURE EDITORIAL HOME (MONOLOGUE + INDIVIDUAL SHOP NOW CARDS) === */
        <main className="w-full overflow-x-clip">
          <HeroCinema
            onEnterShop={handleEnterShop}
            onScrollToStory={() => scrollToTarget('#manifesto')}
          />

          <MaisonManifesto onExploreChapters={() => scrollToTarget('#shop-portal')} />

          <ShopNowShowcase onEnterShop={handleEnterShop} />

          <KasutiShowcase onEnterShop={handleEnterShop} onQuickView={setQuickViewProduct} />

          <StitchAnatomy />

          <ArtisanStory onOpenTrade={() => setTradeOpen(true)} />

          <PatronVoices onQuickView={setQuickViewProduct} />

          <JournalSection onModalStateChange={setJournalModalOpen} />
        </main>
      ) : (
        /* === SPACE 2: DEDICATED LUXURY SHOPPING SPACE (#/shop) === */
        <main className="w-full overflow-x-clip">
          {/* Clean Shop Header Banner */}
          <div className="bg-[#F1EFE9] border-b border-[#E6E3DD]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-3.5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleGoHome('#hero')}
                  className="tactile-btn inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#141413] hover:opacity-65 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
                  <span>Back to Home</span>
                </button>
                <span className="text-[#C8C4BC]" aria-hidden="true">
                  /
                </span>
                <span className="text-xs uppercase tracking-[0.14em] text-[#6E6B66]">
                  The Shop
                </span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto touch-pan-x no-scrollbar">
                <button
                  type="button"
                  onClick={() => handleChangeShopCollection('all')}
                  className={`tactile-btn px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border whitespace-nowrap cursor-pointer ${
                    activeCollection === 'all'
                      ? 'bg-[#141413] text-[#F8F7F4] border-[#141413]'
                      : 'bg-[#FCFBFA] text-[#54524E] border-[#DFDCD5] hover:border-[#141413]'
                  }`}
                >
                  All ({PRODUCTS.length})
                </button>
                {COLLECTIONS.map((col) => {
                  const active = activeCollection === col.slug;
                  return (
                    <button
                      key={col.slug}
                      type="button"
                      onClick={() => handleChangeShopCollection(col.slug)}
                      className={`tactile-btn px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#141413] text-[#F8F7F4] border-[#141413]'
                          : 'bg-[#FCFBFA] text-[#54524E] border-[#DFDCD5] hover:border-[#141413]'
                      }`}
                    >
                      {col.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {activeCollection === 'all' && (
            <WhatsNewRail
              wishlistIds={wishlistIds}
              onQuickView={setQuickViewProduct}
              onAddToBag={handleAddToBag}
              onToggleWishlist={handleToggleWishlist}
              onShopAll={() => scrollToTarget('#boutique')}
            />
          )}

          <BoutiqueCatalog
            activeCollection={activeCollection}
            onChangeCollection={handleChangeShopCollection}
            priceBand={priceBand}
            onChangePriceBand={setPriceBand}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={setQuickViewProduct}
            onAddToBag={handleAddToBag}
            onFilterDrawerChange={setFilterDrawerOpen}
          />
        </main>
      )}

      <Footer
        hasBagBar={hasFloatingBagBar}
        onSelectCollection={handleEnterShop}
        onOpenPolicy={setPolicyModalId}
        onOpenTrade={() => setTradeOpen(true)}
        onOpenCookies={() => setCookieSettingsOpen(true)}
      />

      {/* Crisp Monochrome Modals & Drawers */}
      <ProductModal
        product={quickViewProduct}
        isSaved={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromBag}
        onAddToBag={handleAddToBag}
        onClearBag={() => setBagItems([])}
      />

      <SearchOverlay
        open={searchOpen}
        initialTab={searchTab}
        initialQuery={searchQuery}
        wishlistIds={wishlistIds}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setQuickViewProduct}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      <TradeModal open={tradeOpen} onClose={() => setTradeOpen(false)} />

      <PolicyModal policyId={policyModalId} onClose={() => setPolicyModalId(null)} />

      <ConciergeWidget
        hidden={anyOverlayOpen}
        liftForBagBar={hasFloatingBagBar}
        onOpenTrack={() => setPolicyModalId('track')}
        onOpenTrade={() => setTradeOpen(true)}
      />

      {/* Luxury Floating Bottom Bag Bar (Appears whenever Bag has items) */}
      <FloatingBagBar
        items={bagItems}
        hidden={anyOverlayOpen}
        justAddedNote={bagAddedNote}
        onOpenBag={() => setBagOpen(true)}
      />

      {/* Sculpted Editorial Cookie Consent Banner */}
      <CookieBanner
        forceOpen={cookieSettingsOpen}
        hasBagBar={hasFloatingBagBar}
        hiddenByOverlay={anyOverlayOpen}
        onCloseForce={() => setCookieSettingsOpen(false)}
      />

      {/* Minimal Monochrome Toast (Wishlist actions; sits cleanly above Floating Bag Bar) */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-4 right-16 sm:right-auto sm:left-5 z-[70] max-w-sm bg-[#141413] text-[#F8F7F4] px-4 py-3 border border-white/15 shadow-xl flex items-center gap-2.5 text-xs animate-modal-reveal ${
            hasFloatingBagBar ? 'bottom-[88px] sm:bottom-20' : 'bottom-4 sm:bottom-5'
          }`}
        >
          <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
