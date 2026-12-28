import { Heart } from 'lucide-react';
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
    <article className="group flex flex-col">
      {/* Pure, Unobstructed 0px Rectangular Gallery Frame — Zero corner badges or curved boxes */}
      <div className="relative bg-[#F5F5F5] aspect-[3/4] overflow-hidden">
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
            className="editorial-img-zoom w-full h-full object-cover contrast-[1.05] saturate-[1.06]"
          />
          {product.secondaryImage && (
            <SafeImage
              src={product.secondaryImage}
              fallbackSrc={product.fallbackImage}
              alt={`${product.name} alternate view`}
              objectPosition={product.objectPosition}
              className="absolute inset-0 w-full h-full object-cover contrast-[1.05] saturate-[1.06] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </button>

        {/* Quiet Hover-Only Wishlist Icon */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          aria-label={isSaved ? 'Remove from saved' : 'Save piece'}
          className={`tactile-btn absolute top-3 right-3 w-8 h-8 bg-white/90 flex items-center justify-center text-[#111111] transition-opacity duration-250 cursor-pointer ${
            isSaved ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
          }`}
        >
          <Heart className="w-3.5 h-3.5" strokeWidth={1.5} fill={isSaved ? '#111111' : 'none'} />
        </button>

        {/* Whisper-Clean Hover Action Strip */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out grid grid-cols-2 border-t border-[#EAEAEA]">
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

      {/* Serene Editorial Caption Beneath Frame */}
      <div className="pt-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#888888]">
            {product.craftTechnique}
          </p>

          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="mt-1.5 block text-left font-serif-display text-[1.18rem] leading-[1.3] text-[#111111] hover:opacity-65 transition-opacity line-clamp-2 cursor-pointer"
          >
            {product.name}
          </button>
        </div>

        <div className="mt-2.5 flex items-baseline justify-between gap-2">
          <span className="text-xs font-medium tracking-[0.04em] text-[#111111]">
            {formatINR(product.price)}
          </span>
          {product.stockLeft === 1 && (
            <span className="font-serif-display italic text-xs text-[#767676]">One of One</span>
          )}
        </div>
      </div>
    </article>
  );
}
