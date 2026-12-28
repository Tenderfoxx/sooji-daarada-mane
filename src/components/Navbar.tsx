import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_CONTACT, CollectionSlug } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  bagCount: number;
  wishlistCount: number;
  onNavigate: (target: string) => void;
  onSelectCollection: (slug: CollectionSlug) => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onOpenTrade: () => void;
  onOpenTrack: () => void;
}

type MegaKey = 'sarees' | null;

export function Navbar({
  bagCount,
  wishlistCount,
  onNavigate,
  onSelectCollection,
  onOpenSearch,
  onOpenWishlist,
  onOpenBag,
  onOpenTrade,
  onOpenTrack,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState<MegaKey>(null);

  const jumpToCollection = (slug: CollectionSlug) => {
    setMegaMenu(null);
    setMobileOpen(false);
    onSelectCollection(slug);
  };

  const jumpToSection = (selector: string) => {
    setMegaMenu(null);
    setMobileOpen(false);
    onNavigate(selector);
  };

  return (
    <>
      {/* Tier 0 — Crisp Utility Announcement Bar */}
      <div className="bg-[#111111] text-white text-[10px] tracking-[0.18em] uppercase">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-8 flex items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-4 text-white/75 shrink-0">
            <span>IND · INR ₹</span>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <span>Sandur Direct · GI 134</span>
          </div>

          <p className="mx-auto md:mx-0 text-center truncate text-white/92 font-normal">
            Hand-Stitched in Sandur, Karnataka · Complimentary Insured India Shipping Over ₹5,000
          </p>

          <div className="hidden lg:flex items-center gap-4 text-white/75 shrink-0">
            <button
              type="button"
              onClick={onOpenTrack}
              className="hover:text-white transition-colors cursor-pointer uppercase"
            >
              Track Order
            </button>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <button
              type="button"
              onClick={onOpenTrade}
              className="hover:text-white transition-colors cursor-pointer uppercase"
            >
              Wholesale &amp; Bridal
            </button>
          </div>
        </div>
      </div>

      {/* Tier 1 + Tier 2 Sticky Net-a-Porter Masthead */}
      <header
        className="sticky top-0 z-40 glass-header border-b border-[#E5E5E5]"
        onMouseLeave={() => setMegaMenu(null)}
      >
        {/* Tier 1: Centered Wordmark Masthead */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-[72px] grid grid-cols-3 items-center">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="tactile-btn lg:hidden p-2 -ml-2 text-[#111111] cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="tactile-btn hidden sm:inline-flex items-center gap-2.5 text-left pb-1 border-b border-[#CCCCCC] hover:border-[#111111] text-[#666666] hover:text-[#111111] w-48 md:w-56 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
              <span className="text-[11px] tracking-[0.06em] truncate">
                Search Lambani, Kasuti...
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search"
              className="tactile-btn sm:hidden p-2 text-[#111111] cursor-pointer"
            >
              <Search className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => jumpToSection('#hero')}
              className="tactile-btn inline-flex flex-col items-center cursor-pointer"
            >
              <span className="font-editorial text-lg sm:text-[1.65rem] md:text-[1.85rem] tracking-[0.18em] uppercase text-[#000000] leading-none whitespace-nowrap">
                SOOJI DAARADA MANE
              </span>
              <span className="hidden sm:inline-flex items-center gap-2 mt-1 text-[9px] tracking-[0.26em] uppercase text-[#666666] whitespace-nowrap">
                <span className="font-kannada tracking-normal text-[10px]">
                  {BRAND_CONTACT.kannadaName}
                </span>
                <span>·</span>
                <span>Sandur, Karnataka</span>
              </span>
            </button>
          </div>

          <div className="flex items-center justify-end gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Saved pieces"
              className="tactile-btn inline-flex items-center gap-1.5 text-[#111111] hover:opacity-65 cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
              <span className="hidden md:inline text-[11px] uppercase tracking-[0.14em]">
                Saved
              </span>
              {wishlistCount > 0 && (
                <span className="text-[11px] font-semibold">({wishlistCount})</span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label="Shopping bag"
              className="tactile-btn inline-flex items-center gap-1.5 text-[#111111] hover:opacity-65 cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              <span className="hidden md:inline text-[11px] uppercase tracking-[0.14em]">
                Bag
              </span>
              <span className="min-w-[18px] h-[18px] px-1 bg-[#111111] text-white text-[10px] font-semibold flex items-center justify-center">
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Tier 2: Classic Net-a-Porter Single-Row Category Navigation */}
        <nav
          aria-label="Primary Categories"
          className="hidden lg:block border-t border-[#EAE7E0] bg-[#F8F7F4]"
        >
          <div className="max-w-[1440px] mx-auto px-8 h-11 flex items-center justify-center gap-7 xl:gap-9">
            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => jumpToSection('#whats-new')}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              What&apos;s New
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu('sarees')}
              onClick={() => jumpToCollection('all')}
              className={`text-[11px] font-medium uppercase tracking-[0.15em] whitespace-nowrap cursor-pointer underline-offset-4 ${
                megaMenu === 'sarees' ? 'underline text-black' : 'text-[#111111] hover:underline'
              }`}
            >
              Sarees
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => jumpToCollection('lambani-sarees')}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Lambani
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => jumpToCollection('kasuti-sarees')}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Kasuti Silks
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => jumpToCollection('ilkal-heritage')}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Ilkal
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => jumpToCollection('blouses-suits')}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Blouses &amp; Suits
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => jumpToCollection('jewelry-potlis')}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Jewelry &amp; Potlis
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => jumpToSection('#patron-letters')}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#555555] hover:text-[#111111] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Patron Letters
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => jumpToSection('#the-edit')}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#555555] hover:text-[#111111] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              The Edit
            </button>
          </div>
        </nav>

        {/* Crisp Mega-Menu Dropdown */}
        {megaMenu === 'sarees' && (
          <div className="hidden lg:block absolute left-0 right-0 bg-white border-b border-[#E5E5E5] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.16)] animate-backdrop-fade">
            <div className="max-w-[1440px] mx-auto px-8 py-9 grid grid-cols-12 gap-8">
              <div className="col-span-3 space-y-3 border-r border-[#EFEFEF] pr-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#767676]">
                  Shop by Craft
                </p>
                <ul className="space-y-2.5 text-xs text-[#111111]">
                  <li>
                    <button
                      type="button"
                      onClick={() => jumpToCollection('lambani-sarees')}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Sandur Lambani Embroidered Sarees
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => jumpToCollection('kasuti-sarees')}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Karnataka Kasuti Kanjivaram Silks
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => jumpToCollection('ilkal-heritage')}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Ilkal Tope Teni Handlooms
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => jumpToCollection('all')}
                      className="font-semibold hover:underline underline-offset-4 cursor-pointer"
                    >
                      View All Sarees &amp; Archive →
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-3 space-y-3 border-r border-[#EFEFEF] pr-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#767676]">
                  Editorial &amp; Atelier
                </p>
                <ul className="space-y-2.5 text-xs text-[#111111]">
                  <li>
                    <button
                      type="button"
                      onClick={() => jumpToSection('#craft')}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Anatomy of GI 134 Lambani Stitches
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => jumpToSection('#the-edit')}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      The Sandur House Story
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMegaMenu(null);
                        onOpenTrade();
                      }}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      Bridal Trousseau &amp; Boutique Curation
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-6 grid grid-cols-2 gap-6">
                <button
                  type="button"
                  onClick={() => jumpToCollection('lambani-sarees')}
                  className="group text-left cursor-pointer"
                >
                  <div className="aspect-[16/10] bg-[#F5F5F5] overflow-hidden">
                    <SafeImage
                      src="https://soojidaara.in/cdn/shop/files/DSC00092.jpg?v=1772876157"
                      fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00277.jpg?v=1772876123"
                      alt="The Sandur Lambani Edit"
                      objectPosition="center 22%"
                      className="editorial-img-zoom w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111]">
                    The Sandur Lambani Edit
                  </p>
                  <p className="text-xs text-[#666666] mt-0.5">Explore GI 134 Drapes →</p>
                </button>

                <button
                  type="button"
                  onClick={() => jumpToCollection('kasuti-sarees')}
                  className="group text-left cursor-pointer"
                >
                  <div className="aspect-[16/10] bg-[#F5F5F5] overflow-hidden">
                    <SafeImage
                      src="https://soojidaara.in/cdn/shop/files/EmbroideredSareeStudioPortrait.png?v=1796880429"
                      fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00165.jpg?v=1772876147"
                      alt="Bridal Kasuti Silks"
                      objectPosition="center 16%"
                      className="editorial-img-zoom w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111]">
                    Bridal Kasuti Kanjivarams
                  </p>
                  <p className="text-xs text-[#666666] mt-0.5">Explore Heirloom Silks →</p>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden animate-backdrop-fade">
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-full max-w-xs bg-white text-[#111111] p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E5E5E5]">
                <span className="font-editorial text-sm tracking-[0.16em] uppercase">
                  Sooji Daarada Mane
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-1.5 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 flex flex-col divide-y divide-[#EFEFEF]">
                {[
                  { label: "What's New", action: () => jumpToSection('#whats-new') },
                  { label: 'Lambani Sarees', action: () => jumpToCollection('lambani-sarees') },
                  { label: 'Kasuti Silks', action: () => jumpToCollection('kasuti-sarees') },
                  { label: 'Ilkal Heritage', action: () => jumpToCollection('ilkal-heritage') },
                  { label: 'Blouses & Suits', action: () => jumpToCollection('blouses-suits') },
                  { label: 'Jewelry & Potlis', action: () => jumpToCollection('jewelry-potlis') },
                  { label: 'Patron Letters', action: () => jumpToSection('#patron-letters') },
                  { label: 'The Edit & Story', action: () => jumpToSection('#the-edit') },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    className="py-3.5 text-left text-xs uppercase tracking-[0.16em] font-medium text-[#111111] cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-[#E5E5E5] space-y-2.5 text-xs text-[#555555]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTrade();
                }}
                className="w-full py-3 bg-[#111111] text-white text-[11px] uppercase tracking-[0.16em] font-semibold cursor-pointer"
              >
                Wholesale &amp; Bridal Trousseau
              </button>
              <p className="text-[11px] text-center">{BRAND_CONTACT.phoneDisplay}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
