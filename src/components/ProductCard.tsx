import { Heart, Plus } from 'lucide-react';
import { Product, formatINR } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

export function ProductCard({
  product,
  isSaved,
  onQuickView,
  onAddToBag,
  onToggleWishlist,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col min-w-0">
      {/* Unobstructed Gallery Frame */}
      <div className="relative bg-[#EFECE5] aspect-[3/4] overflow-hidden">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Inspect ${product.name}`}
          className="block w-full h-full text-left cursor-pointer"
        >
          <SafeImage
            src={product.image}
            fallbackSrc={product.fallbackImage}
            alt={product.name}
            objectPosition={product.objectPosition}
            loading="eager"
            className="editorial-img-zoom w-full h-full object-cover brightness-[1.02] contrast-[1.06] saturate-[1.09]"
          />
          {product.secondaryImage && (
            <SafeImage
              src={product.secondaryImage}
              fallbackSrc={product.fallbackImage}
              alt={`${product.name} alternate view`}
              objectPosition={product.objectPosition}
              className="hidden sm:block absolute inset-0 w-full h-full object-cover brightness-[1.02] contrast-[1.06] saturate-[1.09] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </button>

        {/* Wishlist Icon: Gently Visible on Mobile Touch, Hover-Reveal on Desktop */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          aria-label={isSaved ? 'Remove from saved' : 'Save piece'}
          className={`tactile-btn absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-8 h-8 bg-white/90 flex items-center justify-center text-[#111111] transition-opacity duration-250 cursor-pointer ${
            isSaved
              ? 'opacity-100'
              : 'opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100'
          }`}
        >
          <Heart className="w-3.5 h-3.5" strokeWidth={1.6} fill={isSaved ? '#111111' : 'none'} />
        </button>

        {/* Desktop-Only Hover Action Strip (Never Glitches or Overlaps Titles on Mobile Touch) */}
        <div className="hidden sm:grid absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out grid-cols-2 border-t border-[#EAEAEA]">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="tactile-btn py-2.5 bg-white/96 text-[#111111] text-[10px] font-medium uppercase tracking-[0.16em] hover:bg-[#F3F3F3] cursor-pointer"
          >
            Inspect
          </button>
          <button
            type="button"
            onClick={() => onAddToBag(product)}
            className="tactile-btn py-2.5 bg-[#111111] text-white text-[10px] font-medium uppercase tracking-[0.16em] hover:bg-[#333333] cursor-pointer"
          >
            Add to Bag
          </button>
        </div>
      </div>

      {/* Clean Editorial Caption Beneath Frame */}
      <div className="pt-3 sm:pt-4 flex-1 flex flex-col justify-between gap-2">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="block text-left font-serif-display text-[1rem] sm:text-[1.22rem] leading-[1.3] text-[#111111] hover:opacity-65 transition-opacity line-clamp-2 cursor-pointer"
        >
          {product.name}
        </button>

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-medium tracking-[0.02em] text-[#111111]">
            {formatINR(product.price)}
          </span>

          {/* Touch-Friendly Mobile Quick-Add Button */}
          <button
            type="button"
            onClick={() => onAddToBag(product)}
            aria-label={`Add ${product.name} to bag`}
            className="tactile-btn sm:hidden inline-flex items-center gap-1 px-2.5 py-1 bg-[#141413] text-[#F8F7F4] text-[10px] font-semibold uppercase tracking-[0.12em] cursor-pointer"
          >
            <Plus className="w-3 h-3" strokeWidth={2} />
            <span>Add</span>
          </button>

          {product.stockLeft === 1 && (
            <span className="hidden sm:inline font-serif-display italic text-xs text-[#6E6B66]">
              One of One
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
