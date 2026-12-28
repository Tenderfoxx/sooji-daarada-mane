import { useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Search, X } from 'lucide-react';
import { PRODUCTS, Product, formatINR } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface SearchOverlayProps {
  open: boolean;
  initialTab: 'search' | 'wishlist';
  initialQuery?: string;
  wishlistIds: string[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

const SUGGESTED_QUERIES = [
  'Lambani',
  'Kanjivaram',
  'Ilkal',
  'Kasuti',
  'Potli',
  'Kalamkari',
  'Neckpiece',
];

export function SearchOverlay({
  open,
  initialTab,
  initialQuery = '',
  wishlistIds,
  onClose,
  onSelectProduct,
  onAddToBag,
  onToggleWishlist,
}: SearchOverlayProps) {
  const [tab, setTab] = useState<'search' | 'wishlist'>(initialTab);
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTab(initialTab);
    if (open && initialQuery !== undefined) {
      setQuery(initialQuery);
    }
  }, [initialTab, initialQuery, open]);

  useEffect(() => {
    if (!open) return;
    if (tab === 'search') {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, tab, onClose]);

  const results = useMemo(() => {
    if (tab === 'wishlist') {
      return PRODUCTS.filter((p) => wishlistIds.includes(p.id));
    }
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collectionLabel.toLowerCase().includes(q) ||
        p.craftTechnique.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.colorFamily.toLowerCase().includes(q)
    );
  }, [tab, query, wishlistIds]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center p-0 sm:p-8 sm:pt-20 animate-backdrop-fade"
      role="dialog"
      aria-modal="true"
      aria-label="Search and Saved Wishlist"
    >
      <div className="absolute inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />

      <div
        data-lenis-prevent
        className="relative z-10 w-full h-full sm:h-auto max-w-3xl sm:max-h-[82vh] flex flex-col bg-white text-[#111111] sm:border border-[#E5E5E5] shadow-2xl overflow-hidden animate-modal-reveal"
      >
        <div className="px-6 py-4 border-b border-[#E5E5E5] flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setTab('search')}
              className={`pb-1 text-[11px] font-bold uppercase tracking-[0.16em] border-b-2 cursor-pointer ${
                tab === 'search'
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-[#767676] hover:text-[#111111]'
              }`}
            >
              Search Catalog
            </button>
            <button
              type="button"
              onClick={() => setTab('wishlist')}
              className={`pb-1 text-[11px] font-bold uppercase tracking-[0.16em] border-b-2 cursor-pointer ${
                tab === 'wishlist'
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-[#767676] hover:text-[#111111]'
              }`}
            >
              Saved ({wishlistIds.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close overlay"
            className="tactile-btn p-1.5 hover:bg-[#F5F5F5] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {tab === 'search' && (
          <div className="px-6 py-4 bg-[#F7F7F7] border-b border-[#E5E5E5]">
            <div className="relative">
              <Search className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Kanjivaram, Ilkal, Lambani, Potli, Indigo..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-[#CCCCCC] text-[16px] sm:text-sm text-[#111111] placeholder:text-sm focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mr-1">
                Trending:
              </span>
              {SUGGESTED_QUERIES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-2.5 py-1 bg-white border border-[#E0E0E0] text-[11px] text-[#333333] hover:border-[#111111] hover:text-[#000000] cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6">
          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-editorial text-2xl text-[#111111]">
                {tab === 'wishlist' ? 'Your Saved List is Empty' : `No results for “${query}”`}
              </p>
              <p className="mt-2 text-xs text-[#666666]">
                {tab === 'wishlist'
                  ? 'Tap the heart on any saree, blouse, or potli to curate your wishlist.'
                  : 'Try searching for Lambani, Kasuti, Ilkal, Kanjivaram, or Potli.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map((item) => {
                const saved = wishlistIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="flex gap-3.5 p-3 border border-[#E5E5E5] bg-white hover:border-[#111111] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(item);
                      }}
                      className="w-20 h-26 bg-[#F5F5F5] shrink-0 overflow-hidden cursor-pointer"
                    >
                      <SafeImage
                        src={item.image}
                        fallbackSrc={item.fallbackImage}
                        alt={item.name}
                        objectPosition={item.objectPosition}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#767676]">
                          {item.craftTechnique}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectProduct(item);
                          }}
                          className="text-left text-xs font-medium text-[#111111] hover:underline line-clamp-2 mt-0.5 cursor-pointer"
                        >
                          {item.name}
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs font-semibold text-[#111111]">
                          {formatINR(item.price)}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onToggleWishlist(item)}
                            aria-label="Toggle save"
                            className="p-1 text-[#111111] cursor-pointer"
                          >
                            <Heart className="w-3.5 h-3.5" fill={saved ? '#111111' : 'none'} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToBag(item)}
                            className="tactile-btn px-3 py-1 bg-[#111111] text-white text-[10px] font-semibold uppercase tracking-[0.12em] hover:bg-[#333333] cursor-pointer"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
