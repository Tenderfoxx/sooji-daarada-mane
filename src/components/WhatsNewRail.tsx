import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS, Product } from '../data/catalog';
import { ProductCard } from './ProductCard';

interface WhatsNewRailProps {
  wishlistIds: string[];
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onShopAll: () => void;
}

export function WhatsNewRail({
  wishlistIds,
  onQuickView,
  onAddToBag,
  onToggleWishlist,
  onShopAll,
}: WhatsNewRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);

  const scrollRail = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    const distance = railRef.current.clientWidth * 0.78;
    railRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section id="whats-new" className="py-20 sm:py-26 bg-[#FCFBFA] border-b border-[#E6E3DD]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Clean Left 3-Column Editorial Anchor (Zero stacked subheadings) */}
        <div className="lg:col-span-3 lg:pr-4 flex flex-col justify-between h-full">
          <div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#141413] leading-tight">
              What&apos;s New
            </h2>
            <p className="mt-4 text-xs sm:text-[13px] leading-[1.85] text-[#54524E] font-light">
              Fresh off our Sandur stitching frames and North Karnataka pit looms. Each drape is
              hand-counted individually, with rarely more than a single one-of-one edition.
            </p>

            <button
              type="button"
              onClick={onShopAll}
              className="nap-link mt-7 text-[#141413] cursor-pointer"
            >
              Explore All {PRODUCTS.length} Works
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 mt-12">
            <button
              type="button"
              onClick={() => scrollRail('left')}
              aria-label="Scroll new arrivals left"
              className="tactile-btn w-10 h-10 border border-[#D4D0C8] flex items-center justify-center text-[#141413] hover:border-[#141413] hover:bg-[#141413] hover:text-[#F8F7F4] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('right')}
              aria-label="Scroll new arrivals right"
              className="tactile-btn w-10 h-10 border border-[#D4D0C8] flex items-center justify-center text-[#141413] hover:border-[#141413] hover:bg-[#141413] hover:text-[#F8F7F4] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Right 9 Columns — Clean Horizontal Runway Rail */}
        <div className="lg:col-span-9 min-w-0">
          <div
            ref={railRef}
            className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
          >
            {newArrivals.map((product) => (
              <div
                key={product.id}
                className="w-[242px] sm:w-[258px] xl:w-[266px] shrink-0 snap-start"
              >
                <ProductCard
                  product={product}
                  isSaved={wishlistIds.includes(product.id)}
                  onQuickView={onQuickView}
                  onAddToBag={onAddToBag}
                  onToggleWishlist={onToggleWishlist}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
