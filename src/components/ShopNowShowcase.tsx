import { ArrowRight } from 'lucide-react';
import { CollectionSlug, PRODUCTS } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ShopNowShowcaseProps {
  onEnterShop: (slug?: CollectionSlug) => void;
}

interface CollectionCardSpec {
  slug: Exclude<CollectionSlug, 'all'>;
  title: string;
  priceFrom: string;
  image: string;
  hoverImage: string;
  fallback: string;
  objectPosition: string;
  hoverPosition: string;
}

const FLAGSHIP_CARDS: CollectionCardSpec[] = [
  {
    slug: 'lambani-sarees',
    title: 'Sandur Lambani Sarees',
    priceFrom: 'From ₹14,000',
    image: 'https://soojidaara.in/cdn/shop/files/DSC00076.jpg?v=1772876164',
    hoverImage: 'https://soojidaara.in/cdn/shop/files/DSC00147.jpg?v=1772876147',
    fallback: 'https://soojidaara.in/cdn/shop/files/DSC00092.jpg?v=1772876157',
    objectPosition: 'center 16%',
    hoverPosition: 'center 16%',
  },
  {
    slug: 'kasuti-sarees',
    title: 'Karnataka Kasuti Silks',
    priceFrom: 'From ₹15,000',
    image: 'https://soojidaara.in/cdn/shop/files/Mustard_Saree_Studio_Portrait.png?v=1796643110',
    hoverImage: 'https://soojidaara.in/cdn/shop/files/Elegant_Magenta_Saree_Portrait.png?v=1796725655',
    fallback: 'https://soojidaara.in/cdn/shop/files/MustardSareeStudioPortrait.png?v=1796718719',
    objectPosition: 'center 14%',
    hoverPosition: 'center 14%',
  },
];

const CURATED_CARDS: CollectionCardSpec[] = [
  {
    slug: 'ilkal-heritage',
    title: 'Ilkal Handloom Sarees',
    priceFrom: 'From ₹16,000',
    image: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    hoverImage: 'https://soojidaara.in/cdn/shop/files/WhatsApp_Image_2026-12-13_at_18.23.59_1.jpg?v=1797230727',
    fallback: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    objectPosition: 'center 16%',
    hoverPosition: 'center 18%',
  },
  {
    slug: 'blouses-suits',
    title: 'Embroidered Blouses',
    priceFrom: 'From ₹3,200',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4741.jpg?v=1796992438',
    hoverImage: 'https://soojidaara.in/cdn/shop/files/IMG_4737.jpg?v=1796992965',
    fallback: 'https://soojidaara.in/cdn/shop/files/IMG_4716.jpg?v=1796987223',
    objectPosition: 'center 22%',
    hoverPosition: 'center 22%',
  },
  {
    slug: 'jewelry-potlis',
    title: 'Potlis & Tribal Jewelry',
    priceFrom: 'From ₹950',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4865.jpg?v=1797246446',
    hoverImage: 'https://soojidaara.in/cdn/shop/files/IMG_4762.jpg?v=1796894274',
    fallback: 'https://soojidaara.in/cdn/shop/files/IMG_4762.jpg?v=1796894274',
    objectPosition: 'center center',
    hoverPosition: 'center center',
  },
];

export function ShopNowShowcase({ onEnterShop }: ShopNowShowcaseProps) {
  return (
    <section
      id="shop-portal"
      className="py-12 sm:py-16 lg:py-20 bg-[#FCFBFA] text-[#141413] border-b border-[#E6E3DD]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Clean Minimal Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 sm:pb-7 border-b border-[#E6E3DD]">
          <h2 className="font-editorial text-[1.9rem] sm:text-[2.75rem] text-[#141413] leading-tight">
            The Collections
          </h2>

          <button
            type="button"
            onClick={() => onEnterShop('all')}
            className="nap-link text-[#141413] self-start sm:self-end cursor-pointer"
          >
            <span>Shop All {PRODUCTS.length} Pieces</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Row 1 — Two Flagship Visual Cards */}
        <div className="mt-7 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {FLAGSHIP_CARDS.map((card) => (
            <article
              key={card.slug}
              className="group flex flex-col bg-[#FCFBFA] border border-[#E6E3DD] transition-colors duration-300 hover:border-[#C5C0B6]"
            >
              <button
                type="button"
                onClick={() => onEnterShop(card.slug)}
                aria-label={`Shop ${card.title}`}
                className="relative aspect-[4/4.2] md:aspect-[4/4.5] w-full bg-[#EFECE5] overflow-hidden text-left cursor-pointer"
              >
                <SafeImage
                  src={card.image}
                  fallbackSrc={card.fallback}
                  alt={card.title}
                  objectPosition={card.objectPosition}
                  loading="eager"
                  className="editorial-img-zoom w-full h-full object-cover brightness-[1.02] contrast-[1.06] saturate-[1.09]"
                />
                <SafeImage
                  src={card.hoverImage}
                  fallbackSrc={card.fallback}
                  alt={`${card.title} alternate view`}
                  objectPosition={card.hoverPosition}
                  className="absolute inset-0 w-full h-full object-cover brightness-[1.02] contrast-[1.06] saturate-[1.09] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                />
              </button>

              {/* Unified Zero-Truncation Card Footer */}
              <div className="p-5 sm:px-7 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-editorial text-[1.5rem] sm:text-[1.85rem] text-[#141413] leading-tight">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#54524E]">{card.priceFrom}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onEnterShop(card.slug)}
                  className="shop-now-cta tactile-btn group/btn relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3 bg-[#141413] text-[#F8F7F4] text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer shrink-0"
                >
                  <span className="relative z-10">Shop Now</span>
                  <ArrowRight
                    className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                    strokeWidth={1.75}
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Row 2 — Three Sculpted Curated Cards (Never Truncates on Mobile) */}
        <div className="mt-5 sm:mt-6 lg:mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {CURATED_CARDS.map((card) => (
            <article
              key={card.slug}
              className="group flex flex-col bg-[#FCFBFA] border border-[#E6E3DD] transition-colors duration-300 hover:border-[#C5C0B6]"
            >
              <button
                type="button"
                onClick={() => onEnterShop(card.slug)}
                aria-label={`Shop ${card.title}`}
                className="relative aspect-[4/4.2] md:aspect-[3/3.75] w-full bg-[#EFECE5] overflow-hidden text-left cursor-pointer"
              >
                <SafeImage
                  src={card.image}
                  fallbackSrc={card.fallback}
                  alt={card.title}
                  objectPosition={card.objectPosition}
                  loading="eager"
                  className="editorial-img-zoom w-full h-full object-cover brightness-[1.02] contrast-[1.06] saturate-[1.08]"
                />
                <SafeImage
                  src={card.hoverImage}
                  fallbackSrc={card.fallback}
                  alt={`${card.title} alternate view`}
                  objectPosition={card.hoverPosition}
                  className="absolute inset-0 w-full h-full object-cover brightness-[1.02] contrast-[1.06] saturate-[1.08] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                />
              </button>

              <div className="p-5 sm:p-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <div>
                  <h3 className="font-editorial text-[1.45rem] sm:text-[1.45rem] text-[#141413] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#54524E]">{card.priceFrom}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onEnterShop(card.slug)}
                  className="shop-now-cta tactile-btn group/btn relative overflow-hidden w-full xl:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3 xl:py-2.5 bg-[#141413] text-[#F8F7F4] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer shrink-0"
                >
                  <span className="relative z-10">Shop Now</span>
                  <ArrowRight
                    className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                    strokeWidth={1.75}
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
