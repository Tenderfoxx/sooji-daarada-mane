import { ArrowRight } from 'lucide-react';
import { CollectionSlug, PRODUCTS, Product, formatINR } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface KasutiShowcaseProps {
  onEnterShop: (slug?: CollectionSlug) => void;
  onQuickView: (product: Product) => void;
}

const KASUTI_SPOTLIGHT_IDS = ['sdm-ks-01', 'sdm-ks-03', 'sdm-ks-04'] as const;

export function KasutiShowcase({ onEnterShop, onQuickView }: KasutiShowcaseProps) {
  const kasutiPieces = KASUTI_SPOTLIGHT_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  const totalKasutiCount = PRODUCTS.filter((p) => p.collection === 'kasuti-sarees').length;

  return (
    <section
      id="kasuti-atelier"
      className="py-12 sm:py-16 lg:py-20 bg-[#F1EFE9] text-[#141413] border-b border-[#E6E3DD]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 sm:pb-7 border-b border-[#DFDCD5]">
          <h2 className="font-editorial text-[1.9rem] sm:text-[2.75rem] text-[#141413] leading-tight">
            Karnataka Kasuti Silks
          </h2>

          <button
            type="button"
            onClick={() => onEnterShop('kasuti-sarees')}
            className="nap-link text-[#141413] self-start sm:self-end cursor-pointer"
          >
            <span>Shop All {totalKasutiCount} Silks</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Silky Horizontal Swipe Carousel on Mobile + 3-Col Studio Grid on Desktop */}
        <div className="mt-7 sm:mt-8 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-4 px-4 pb-1 md:grid md:grid-cols-3 md:gap-6 lg:gap-8 md:mx-0 md:px-0 md:overflow-visible">
          {kasutiPieces.map((piece) => (
            <article
              key={piece.id}
              className="group w-[80vw] max-w-[310px] shrink-0 snap-start md:w-auto md:max-w-none flex flex-col bg-[#FCFBFA] border border-[#E6E3DD] transition-colors duration-300 hover:border-[#C5C0B6]"
            >
              <button
                type="button"
                onClick={() => onQuickView(piece)}
                aria-label={`Inspect ${piece.name}`}
                className="relative aspect-[3/3.8] md:aspect-[3/4.05] w-full bg-[#EFECE5] overflow-hidden text-left cursor-pointer"
              >
                <SafeImage
                  src={piece.image}
                  fallbackSrc={piece.fallbackImage}
                  alt={piece.name}
                  objectPosition={piece.objectPosition}
                  loading="eager"
                  className="editorial-img-zoom w-full h-full object-cover brightness-[1.03] contrast-[1.07] saturate-[1.1]"
                />
                {piece.secondaryImage && (
                  <SafeImage
                    src={piece.secondaryImage}
                    fallbackSrc={piece.fallbackImage}
                    alt={`${piece.name} detail view`}
                    objectPosition={piece.objectPosition}
                    className="absolute inset-0 w-full h-full object-cover brightness-[1.03] contrast-[1.07] saturate-[1.1] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                  />
                )}
              </button>

              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onQuickView(piece)}
                  className="block text-left font-editorial text-lg sm:text-[1.4rem] text-[#141413] leading-snug hover:opacity-65 transition-opacity cursor-pointer"
                >
                  {piece.name}
                </button>

                <div className="pt-3.5 border-t border-[#ECE9E2] flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[#141413]">{formatINR(piece.price)}</p>

                  <button
                    type="button"
                    onClick={() => onEnterShop('kasuti-sarees')}
                    className="shop-now-cta tactile-btn group/btn relative overflow-hidden inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#141413] text-[#F8F7F4] text-xs font-semibold uppercase tracking-[0.15em] cursor-pointer shrink-0"
                  >
                    <span className="relative z-10">Shop Now</span>
                    <ArrowRight
                      className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
