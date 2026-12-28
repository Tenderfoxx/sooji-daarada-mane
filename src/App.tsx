import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Check } from 'lucide-react';
import { CollectionSlug, PRODUCTS, Product } from './data/catalog';
import { PolicyDoc } from './data/editorial';
import { Navbar } from './components/Navbar';
import { HeroCinema } from './components/HeroCinema';
import { MaisonManifesto } from './components/MaisonManifesto';
import { WhatsNewRail } from './components/WhatsNewRail';
import { CollectionsShowcase } from './components/CollectionsShowcase';
import { BoutiqueCatalog, PriceBand } from './components/BoutiqueCatalog';
import { StitchAnatomy } from './components/StitchAnatomy';
import { ArtisanStory } from './components/ArtisanStory';
import { PatronVoices } from './components/PatronVoices';
import { JournalSection } from './components/JournalSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { PolicyModal, TradeModal } from './components/TradePolicyModals';
import { ConciergeWidget } from './components/ConciergeWidget';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_BAG_KEY = 'sdm_atelier_bag_v1';
const STORAGE_WISHLIST_KEY = 'sdm_atelier_wishlist_v1';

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

  const [activeCollection, setActiveCollection] = useState<CollectionSlug>('all');
  const [priceBand, setPriceBand] = useState<PriceBand>('all');
  const [bagItems, setBagItems] = useState<BagItem[]>(loadSavedBag);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadSavedWishlist);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTab, setSearchTab] = useState<'search' | 'wishlist'>('search');
  const [tradeOpen, setTradeOpen] = useState(false);
  const [policyModalId, setPolicyModalId] = useState<PolicyDoc['id'] | 'track' | null>(null);
  const [journalModalOpen, setJournalModalOpen] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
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
      lenisRef.current.scrollTo(el, { offset: -116, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectCollection = useCallback(
    (slug: CollectionSlug) => {
      setActiveCollection(slug);
      setPriceBand('all');
      scrollToTarget('#boutique');
    },
    [scrollToTarget]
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
      showToast(`Added “${product.name}” to Bag`);
    },
    [showToast]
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

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413]">
      <Navbar
        bagCount={bagCount}
        wishlistCount={wishlistIds.length}
        onNavigate={scrollToTarget}
        onSelectCollection={handleSelectCollection}
        onOpenSearch={() => {
          setSearchTab('search');
          setSearchOpen(true);
        }}
        onOpenWishlist={() => {
          setSearchTab('wishlist');
          setSearchOpen(true);
        }}
        onOpenBag={() => setBagOpen(true)}
        onOpenTrade={() => setTradeOpen(true)}
        onOpenTrack={() => setPolicyModalId('track')}
      />

      <main>
        {/* Clean Full-Bleed Real Studio Hero Diptych (Zero Corner Boxes) */}
        <HeroCinema
          onSelectCollection={handleSelectCollection}
          onScrollToStory={() => scrollToTarget('#the-edit')}
        />

        {/* Quiet Opening Editorial Monologue */}
        <MaisonManifesto onExploreChapters={() => scrollToTarget('#whats-new')} />

        {/* Classic Net-a-Porter 3/9 Split "What's New" Rail (Unobstructed Cards) */}
        <WhatsNewRail
          wishlistIds={wishlistIds}
          onQuickView={setQuickViewProduct}
          onAddToBag={handleAddToBag}
          onToggleWishlist={handleToggleWishlist}
          onShopAll={() => handleSelectCollection('all')}
        />

        {/* Net-a-Porter 2-Up Feature Spread + 3-Up Houses of Sandur */}
        <CollectionsShowcase onSelectCollection={handleSelectCollection} />

        {/* Classic Net-a-Porter Left-Sidebar Faceted Archive Boutique (Clean Unobstructed Cards) */}
        <BoutiqueCatalog
          activeCollection={activeCollection}
          onChangeCollection={setActiveCollection}
          priceBand={priceBand}
          onChangePriceBand={setPriceBand}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
          onAddToBag={handleAddToBag}
          onFilterDrawerChange={setFilterDrawerOpen}
        />

        {/* Clean Interactive Textile Macro Study (Zero Corner Boxes) */}
        <StitchAnatomy />

        {/* The Hands Behind Every Thread */}
        <ArtisanStory onOpenTrade={() => setTradeOpen(true)} />

        {/* Upgraded Visual Collector Notes Showcase */}
        <PatronVoices onQuickView={setQuickViewProduct} />

        {/* The Sandur Journal */}
        <JournalSection onModalStateChange={setJournalModalOpen} />
      </main>

      <Footer
        onSelectCollection={handleSelectCollection}
        onOpenPolicy={setPolicyModalId}
        onOpenTrade={() => setTradeOpen(true)}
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
        wishlistIds={wishlistIds}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setQuickViewProduct}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      <TradeModal open={tradeOpen} onClose={() => setTradeOpen(false)} />

      <PolicyModal policyId={policyModalId} onClose={() => setPolicyModalId(null)} />

      <ConciergeWidget
        onOpenTrack={() => setPolicyModalId('track')}
        onOpenTrade={() => setTradeOpen(true)}
      />

      {/* Minimal Monochrome Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 max-w-sm bg-[#111111] text-white px-4 py-3 border border-white/15 shadow-xl flex items-center gap-2.5 text-xs animate-modal-reveal"
        >
          <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
