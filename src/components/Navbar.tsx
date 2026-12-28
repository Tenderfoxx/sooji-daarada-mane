import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_CONTACT, CollectionSlug, formatINR } from '../data/catalog';
import { SafeImage } from './SafeImage';

export type ActivePage = 'home' | 'shop';

interface NavbarProps {
  activePage: ActivePage;
  bagCount: number;
  bagSubtotal: number;
  wishlistCount: number;
  onGoHome: (sectionSelector?: string) => void;
  onEnterShop: (slug?: CollectionSlug) => void;
  onOpenSearch: (initialQuery?: string) => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onOpenTrade: () => void;
}

type MegaKey = 'shop' | null;

export function Navbar({
  activePage,
  bagCount,
  bagSubtotal,
  wishlistCount,
  onGoHome,
  onEnterShop,
  onOpenSearch,
  onOpenWishlist,
  onOpenBag,
  onOpenTrade,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState<MegaKey>(null);
  const [searchInput, setSearchInput] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  // Smoothly hide search bar once the user scrolls down
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setIsScrolled((prev) => {
        if (!prev && y > 56) return true;
        if (prev && y < 24) return false;
        return prev;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openShop = (slug: CollectionSlug = 'all') => {
    setMegaMenu(null);
    setMobileOpen(false);
    onEnterShop(slug);
  };

  const openHomeSection = (selector?: string) => {
    setMegaMenu(null);
    setMobileOpen(false);
    onGoHome(selector);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onOpenSearch(searchInput.trim());
  };

  return (
    <>
      {/* Sticky Editorial Masthead — Rigid 100% Width, Dead-Center Crest + Wordmark Down to 320px */}
      <header
        className="sticky top-0 z-40 w-full max-w-full"
        onMouseLeave={() => setMegaMenu(null)}
      >
        <div className="relative z-20 w-full glass-header border-b border-[#E6E3DD]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 sm:h-[78px] grid grid-cols-[40px_1fr_40px] lg:grid-cols-3 items-center gap-2 sm:gap-4">
          {/* Left: Mobile Menu Button (40px) + Desktop Side Search Bar (auto-hides cleanly on scroll) */}
          <div className="flex items-center justify-start min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="tactile-btn lg:hidden relative w-10 h-10 flex items-center justify-start text-[#141413] shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
              {bagCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-2 left-4 w-2 h-2 rounded-full bg-[#141413]"
                />
              )}
            </button>

            {/* Desktop Wide Search Bar (fades & tucks cleanly when scrolling down) */}
            <div className="hidden lg:flex items-center w-full max-w-[340px]">
              {isScrolled ? (
                <button
                  type="button"
                  onClick={() => onOpenSearch('')}
                  aria-label="Open search"
                  className="tactile-btn inline-flex items-center gap-2 px-3 py-2 text-[#54524E] hover:text-[#141413] cursor-pointer"
                >
                  <Search className="w-4 h-4" strokeWidth={1.7} />
                  <span className="text-xs uppercase tracking-[0.14em]">Search</span>
                </button>
              ) : (
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center w-full h-10 bg-[#FCFBFA] border border-[#C8C4BC] hover:border-[#141413] focus-within:border-[#141413] transition-all duration-300"
                >
                  <Search className="w-4 h-4 ml-3 text-[#54524E] shrink-0" strokeWidth={1.7} />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search sarees, Kasuti..."
                    aria-label="Search products"
                    className="flex-1 min-w-0 h-full px-2.5 bg-transparent text-sm text-[#141413] placeholder:text-[#787570] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Run search"
                    className="tactile-btn h-full px-3.5 bg-[#141413] text-[#F8F7F4] text-[11px] font-medium uppercase tracking-[0.12em] hover:bg-[#2F2D2A] shrink-0 cursor-pointer"
                  >
                    Search
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Center: Pure Optically & Mathematically Centered Wordmark + Kannada (Crest sits beside on desktop, mirrors Menu on mobile right!) */}
          <div className="flex items-center justify-center text-center min-w-0">
            <button
              type="button"
              onClick={() => openHomeSection('#hero')}
              className="tactile-btn inline-flex items-center justify-center gap-3 max-w-full cursor-pointer"
            >
              <img
                src={BRAND_CONTACT.logoUrl}
                alt="Sooji Daarada Mane crest"
                className="hidden lg:block h-11 w-auto object-contain shrink-0"
              />
              <span className="flex flex-col items-center text-center min-w-0">
                <span className="font-editorial text-[clamp(13px,4vw,16.5px)] sm:text-[1.5rem] md:text-[1.7rem] tracking-[0.11em] sm:tracking-[0.17em] uppercase text-[#141413] leading-none whitespace-nowrap">
                  SOOJI DAARADA MANE
                </span>
                <span className="inline-flex items-center justify-center gap-1.5 sm:gap-2 mt-1 text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#6E6B66] whitespace-nowrap">
                  <span className="font-kannada tracking-normal text-[11px] sm:text-xs text-[#54524E]">
                    {BRAND_CONTACT.kannadaName}
                  </span>
                  <span className="hidden sm:inline">·</span>
                  <span className="hidden sm:inline">Sandur, Karnataka</span>
                </span>
              </span>
            </button>
          </div>

          {/* Right: Balanced 40px Mobile Slot (Official Crest at top, Search Icon on scroll) + Desktop Saved & Bag */}
          <div className="flex items-center justify-end gap-5 shrink-0">
            <div className="lg:hidden relative w-10 h-10 flex items-center justify-end">
              {/* Official Brand Crest mirroring left Menu icon when at top of page */}
              <button
                type="button"
                onClick={() => openHomeSection('#hero')}
                aria-label="Sooji Daarada Mane home"
                tabIndex={isScrolled ? -1 : 0}
                className={`tactile-btn absolute inset-0 flex items-center justify-end transition-opacity duration-250 cursor-pointer ${
                  isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
                }`}
              >
                <img
                  src={BRAND_CONTACT.logoUrl}
                  alt="Sooji Daarada Mane crest"
                  className="h-9 w-auto object-contain"
                />
              </button>

              {/* Clean Search Trigger when scrolled down and Search bar is hidden */}
              <button
                type="button"
                onClick={() => onOpenSearch(searchInput.trim())}
                aria-label="Open search"
                tabIndex={isScrolled ? 0 : -1}
                className={`tactile-btn absolute inset-0 flex items-center justify-end text-[#141413] transition-opacity duration-250 cursor-pointer ${
                  isScrolled ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
              >
                <Search className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Desktop Saved & Bag */}
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Saved pieces"
              className="tactile-btn hidden lg:inline-flex items-center gap-1.5 text-[#141413] hover:opacity-65 cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="hidden xl:inline text-xs font-medium uppercase tracking-[0.14em]">
                Saved
              </span>
              {wishlistCount > 0 && <span className="text-xs font-semibold">({wishlistCount})</span>}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label="Shopping bag"
              className="tactile-btn hidden lg:inline-flex items-center gap-2 text-[#141413] hover:opacity-65 cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="hidden xl:inline text-xs font-medium uppercase tracking-[0.14em]">
                Bag
              </span>
              <span className="min-w-[20px] h-[20px] px-1.5 bg-[#141413] text-[#F8F7F4] text-xs font-semibold flex items-center justify-center">
                {bagCount}
              </span>
            </button>
          </div>
          </div>
        </div>

        {/* Mobile Full-Width Search Bar — Out-of-Flow GPU Slide Behind Masthead (ZERO Scroll Reflow/Jitter!) */}
        <div
          className={`lg:hidden absolute inset-x-0 top-full z-10 bg-[#F8F7F4]/98 backdrop-blur-md border-b border-[#E6E3DD] transition-[transform,opacity] duration-300 ease-out will-change-transform ${
            isScrolled
              ? '-translate-y-full opacity-0 pointer-events-none'
              : 'translate-y-0 opacity-100'
          }`}
        >
          <div className="px-5 py-2">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center w-full h-10 bg-[#FCFBFA] border border-[#C8C4BC] focus-within:border-[#141413]"
            >
              <Search className="w-4 h-4 ml-3 text-[#54524E] shrink-0" strokeWidth={1.7} />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search sarees, Kasuti..."
                aria-label="Search products"
                className="flex-1 min-w-0 h-full px-2.5 bg-transparent text-[16px] sm:text-sm text-[#141413] placeholder:text-[#787570] placeholder:text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="tactile-btn h-full px-4 bg-[#141413] text-[#F8F7F4] text-xs font-medium uppercase tracking-[0.12em] shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Desktop Single-Row Navigation Strip */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:block relative z-20 border-b border-[#E6E3DD] bg-[#F8F7F4]"
        >
          <div className="max-w-[1440px] mx-auto px-8 h-11 flex items-center justify-center gap-10 xl:gap-12">
            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => openHomeSection('#hero')}
              className={`text-xs uppercase tracking-[0.15em] whitespace-nowrap cursor-pointer underline-offset-4 ${
                activePage === 'home'
                  ? 'font-semibold text-[#141413] underline'
                  : 'font-medium text-[#54524E] hover:text-[#141413] hover:underline'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu('shop')}
              onClick={() => openShop('all')}
              className={`text-xs uppercase tracking-[0.15em] whitespace-nowrap cursor-pointer underline-offset-4 ${
                activePage === 'shop' || megaMenu === 'shop'
                  ? 'font-semibold text-[#141413] underline'
                  : 'font-medium text-[#54524E] hover:text-[#141413] hover:underline'
              }`}
            >
              Collections
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => openHomeSection('#kasuti-atelier')}
              className="text-xs font-medium uppercase tracking-[0.15em] text-[#54524E] hover:text-[#141413] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Kasuti Silks
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => openHomeSection('#the-edit')}
              className="text-xs font-medium uppercase tracking-[0.15em] text-[#54524E] hover:text-[#141413] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Our Story
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => openHomeSection('#patron-letters')}
              className="text-xs font-medium uppercase tracking-[0.15em] text-[#54524E] hover:text-[#141413] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Reviews
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => openHomeSection('#journal')}
              className="text-xs font-medium uppercase tracking-[0.15em] text-[#54524E] hover:text-[#141413] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Journal
            </button>
          </div>
        </nav>

        {/* Collections Hover Mega-Menu */}
        {megaMenu === 'shop' && (
          <div className="hidden lg:block absolute left-0 right-0 z-20 bg-[#FCFBFA] border-b border-[#E6E3DD] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.16)] animate-backdrop-fade">
            <div className="max-w-[1440px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
              <div className="col-span-3 space-y-3 border-r border-[#EAE7E0] pr-6">
                <ul className="space-y-3 text-sm text-[#141413]">
                  <li>
                    <button
                      type="button"
                      onClick={() => openShop('all')}
                      className="font-semibold hover:underline underline-offset-4 cursor-pointer"
                    >
                      All Pieces →
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openShop('lambani-sarees')}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Sandur Lambani Sarees
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openShop('kasuti-sarees')}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Karnataka Kasuti Silks
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openShop('ilkal-heritage')}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Ilkal Handloom Sarees
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openShop('blouses-suits')}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Embroidered Blouses
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openShop('jewelry-potlis')}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Potlis &amp; Tribal Jewelry
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-9 grid grid-cols-3 gap-6">
                <button
                  type="button"
                  onClick={() => openShop('lambani-sarees')}
                  className="group text-left cursor-pointer"
                >
                  <div className="aspect-[16/10] bg-[#EFECE5] overflow-hidden">
                    <SafeImage
                      src="https://soojidaara.in/cdn/shop/files/DSC00076.jpg?v=1772876164"
                      fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00147.jpg?v=1772876147"
                      alt="Sandur Lambani Sarees"
                      objectPosition="center 18%"
                      className="editorial-img-zoom w-full h-full object-cover brightness-[1.02] contrast-[1.06] saturate-[1.08]"
                    />
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                    Sandur Lambani Sarees
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => openShop('kasuti-sarees')}
                  className="group text-left cursor-pointer"
                >
                  <div className="aspect-[16/10] bg-[#EFECE5] overflow-hidden">
                    <SafeImage
                      src="https://soojidaara.in/cdn/shop/files/Elegant_Magenta_Saree_Portrait.png?v=1796725655"
                      fallbackSrc="https://soojidaara.in/cdn/shop/files/Mustard_Saree_Studio_Portrait.png?v=1796643110"
                      alt="Karnataka Kasuti Silks"
                      objectPosition="center 15%"
                      className="editorial-img-zoom w-full h-full object-cover brightness-[1.02] contrast-[1.06] saturate-[1.08]"
                    />
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                    Karnataka Kasuti Silks
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => openShop('jewelry-potlis')}
                  className="group text-left cursor-pointer"
                >
                  <div className="aspect-[16/10] bg-[#EFECE5] overflow-hidden">
                    <SafeImage
                      src="https://soojidaara.in/cdn/shop/files/IMG_4865.jpg?v=1797246446"
                      fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4762.jpg?v=1796894274"
                      alt="Potlis and Tribal Jewelry"
                      objectPosition="center center"
                      className="editorial-img-zoom w-full h-full object-cover brightness-[1.02] contrast-[1.06] saturate-[1.08]"
                    />
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                    Potlis &amp; Tribal Jewelry
                  </p>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Fixed-Height Mobile Search Flow Spacer — Prevents Any Layout Shift When Search Hides */}
      <div aria-hidden="true" className="lg:hidden h-[57px] bg-[#F8F7F4]" />

      {/* Mobile Navigation Sidebar — Houses Bag & Saved Cleanly So Masthead Logo Stays Dead-Center */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden animate-backdrop-fade">
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div
            data-lenis-prevent
            className="absolute inset-y-0 left-0 w-[86vw] max-w-xs bg-[#FCFBFA] text-[#141413] p-6 flex flex-col justify-between overflow-y-auto overscroll-contain shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E6E3DD]">
                <div className="flex items-center gap-2.5">
                  <img
                    src={BRAND_CONTACT.logoUrl}
                    alt="Sooji Daarada Mane crest"
                    className="h-9 w-auto object-contain shrink-0"
                  />
                  <div>
                    <span className="block font-editorial text-sm tracking-[0.12em] uppercase">
                      Sooji Daarada Mane
                    </span>
                    <span className="block font-kannada text-xs text-[#6E6B66] mt-0.5">
                      {BRAND_CONTACT.kannadaName}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 -mr-2 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Dedicated Bag & Saved Utilities Inside Mobile Sidebar */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBag();
                  }}
                  className="tactile-btn p-3 bg-[#141413] text-[#F8F7F4] text-left flex flex-col justify-between gap-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
                    <span className="min-w-[20px] h-5 px-1.5 bg-[#F8F7F4] text-[#141413] text-[11px] font-semibold flex items-center justify-center">
                      {bagCount}
                    </span>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em]">My Bag</p>
                    <p className="text-[11px] text-white/70 mt-0.5">
                      {bagCount > 0 ? formatINR(bagSubtotal) : 'Empty'}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenWishlist();
                  }}
                  className="tactile-btn p-3 bg-[#F1EFE9] border border-[#DFDCD5] text-[#141413] text-left flex flex-col justify-between gap-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <Heart className="w-4 h-4" strokeWidth={1.6} />
                    <span className="text-xs font-semibold text-[#54524E]">{wishlistCount}</span>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em]">Saved</p>
                    <p className="text-[11px] text-[#6E6B66] mt-0.5">Wishlist</p>
                  </div>
                </button>
              </div>

              <button
                type="button"
                onClick={() => openShop('all')}
                className="tactile-btn mt-3 w-full py-3 border border-[#141413] text-[#141413] text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Shop All Collections</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-5 flex flex-col divide-y divide-[#ECE9E3]">
                {[
                  { label: 'Home', action: () => openHomeSection('#hero') },
                  { label: 'Lambani Sarees', action: () => openShop('lambani-sarees') },
                  { label: 'Kasuti Silks', action: () => openShop('kasuti-sarees') },
                  { label: 'Ilkal Sarees', action: () => openShop('ilkal-heritage') },
                  { label: 'Embroidered Blouses', action: () => openShop('blouses-suits') },
                  { label: 'Potlis & Jewelry', action: () => openShop('jewelry-potlis') },
                  { label: 'Our Story', action: () => openHomeSection('#the-edit') },
                  { label: 'Reviews', action: () => openHomeSection('#patron-letters') },
                  { label: 'Journal', action: () => openHomeSection('#journal') },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    className="py-3.5 text-left text-xs uppercase tracking-[0.14em] font-medium text-[#141413] cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-[#E6E3DD] space-y-2.5 text-xs text-[#66635D]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTrade();
                }}
                className="w-full py-3 border border-[#141413] text-[#141413] text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
              >
                Bridal &amp; Bulk Orders
              </button>
              <p className="text-xs text-center">{BRAND_CONTACT.phoneDisplay}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
