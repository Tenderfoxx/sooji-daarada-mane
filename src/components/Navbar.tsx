import { FormEvent, useState } from 'react';
import { ArrowRight, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_CONTACT, CollectionSlug } from '../data/catalog';
import { SafeImage } from './SafeImage';

export type ActivePage = 'home' | 'shop';

interface NavbarProps {
  activePage: ActivePage;
  bagCount: number;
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
      {/* Sticky Luxury Editorial Masthead — Zero Mobile Overlap, Centered Kannada Wordmark */}
      <header
        className="sticky top-0 z-30 glass-header border-b border-[#E6E3DD]"
        onMouseLeave={() => setMegaMenu(null)}
      >
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-8 h-16 sm:h-[78px] grid grid-cols-[auto_1fr_auto] lg:grid-cols-3 items-center gap-2 sm:gap-4">
          {/* Left: Mobile Menu + Wider Desktop Side Search Bar */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="tactile-btn lg:hidden w-10 h-10 -ml-1.5 flex items-center justify-center text-[#141413] shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>

            <form
              onSubmit={handleSearchSubmit}
              className="hidden lg:flex items-center w-full max-w-[340px] h-10 bg-[#FCFBFA] border border-[#C8C4BC] hover:border-[#141413] focus-within:border-[#141413] transition-colors"
            >
              <Search className="w-4 h-4 ml-3 text-[#54524E] shrink-0" strokeWidth={1.7} />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search sarees, Kasuti, potlis..."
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
          </div>

          {/* Center: Classic Centered Wordmark in Exact Font + Kannada (Fits cleanly on 375px+) */}
          <div className="text-center min-w-0 px-1">
            <button
              type="button"
              onClick={() => openHomeSection('#hero')}
              className="tactile-btn inline-flex flex-col items-center max-w-full cursor-pointer"
            >
              <span className="font-editorial text-[14px] min-[390px]:text-[15.5px] sm:text-[1.55rem] md:text-[1.75rem] tracking-[0.11em] sm:tracking-[0.18em] uppercase text-[#141413] leading-none whitespace-nowrap">
                SOOJI DAARADA MANE
              </span>
              <span className="inline-flex items-center gap-1.5 sm:gap-2 mt-1 sm:mt-1.5 text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[#6E6B66] whitespace-nowrap">
                <span className="font-kannada tracking-normal text-[11px] sm:text-xs text-[#54524E]">
                  {BRAND_CONTACT.kannadaName}
                </span>
                <span className="hidden sm:inline">·</span>
                <span className="hidden sm:inline">Sandur, Karnataka</span>
              </span>
            </button>
          </div>

          {/* Right: Clean Saved & Bag Utilities */}
          <div className="flex items-center justify-end gap-2.5 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Saved pieces"
              className="tactile-btn w-9 h-9 sm:w-auto sm:h-auto flex items-center justify-center sm:inline-flex sm:gap-1.5 text-[#141413] hover:opacity-65 cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="hidden xl:inline text-xs font-medium uppercase tracking-[0.14em]">
                Saved
              </span>
              {wishlistCount > 0 && (
                <span className="hidden sm:inline text-xs font-semibold">({wishlistCount})</span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label="Shopping bag"
              className="tactile-btn inline-flex items-center gap-1.5 sm:gap-2 text-[#141413] hover:opacity-65 cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="hidden xl:inline text-xs font-medium uppercase tracking-[0.14em]">
                Bag
              </span>
              <span className="min-w-[20px] h-[20px] px-1.5 bg-[#141413] text-[#F8F7F4] text-[11px] sm:text-xs font-semibold flex items-center justify-center">
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Full-Width Symmetrical Search Bar */}
        <div className="lg:hidden px-4 pb-3">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center w-full h-10 bg-[#FCFBFA] border border-[#C8C4BC] focus-within:border-[#141413]"
          >
            <Search className="w-4 h-4 ml-3 text-[#54524E] shrink-0" strokeWidth={1.7} />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search sarees, Kasuti, potlis..."
              aria-label="Search products"
              className="flex-1 min-w-0 h-full px-2.5 bg-transparent text-sm text-[#141413] placeholder:text-[#787570] focus:outline-none"
            />
            <button
              type="submit"
              className="tactile-btn h-full px-4 bg-[#141413] text-[#F8F7F4] text-xs font-medium uppercase tracking-[0.12em] shrink-0 cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        {/* Desktop Single-Row Navigation Strip */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:block border-t border-[#EAE7E0] bg-[#F8F7F4]"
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
          <div className="hidden lg:block absolute left-0 right-0 bg-[#FCFBFA] border-b border-[#E6E3DD] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.16)] animate-backdrop-fade">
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

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden animate-backdrop-fade">
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div
            data-lenis-prevent
            className="absolute inset-y-0 left-0 w-[86vw] max-w-xs bg-[#FCFBFA] text-[#141413] p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E6E3DD]">
                <div>
                  <span className="block font-editorial text-base tracking-[0.14em] uppercase">
                    Sooji Daarada Mane
                  </span>
                  <span className="block font-kannada text-xs text-[#6E6B66] mt-0.5">
                    {BRAND_CONTACT.kannadaName}
                  </span>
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

              <button
                type="button"
                onClick={() => openShop('all')}
                className="tactile-btn mt-5 w-full py-3.5 bg-[#141413] text-[#F8F7F4] text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 cursor-pointer"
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
