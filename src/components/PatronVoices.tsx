import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { PRODUCTS, Product } from '../data/catalog';
import { TESTIMONIALS } from '../data/editorial';
import { SafeImage } from './SafeImage';

interface PatronVoicesProps {
  onQuickView: (product: Product) => void;
}

// Actual Full-Resolution Client Photographs from Official soojidaara.in Testimonials
const REVIEW_VISUALS: Record<
  string,
  {
    productId: string;
    image: string;
    fallback: string;
    objectPosition: string;
    shortName: string;
  }
> = {
  't-shefali': {
    productId: 'sdm-ls-01',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_1088.jpg?v=1772879407',
    fallback: 'https://soojidaara.in/cdn/shop/files/IMG_4548.jpg?v=1797074589',
    objectPosition: '55% 10%',
    shortName: 'Shefali',
  },
  't-poongothai': {
    productId: 'sdm-jp-02',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_1010_efcbe881-9b59-4f47-8238-85ec2deab643.jpg?v=1772878105',
    fallback: 'https://soojidaara.in/cdn/shop/files/IMG_4762.jpg?v=1796894274',
    objectPosition: '50% 38%',
    shortName: 'Poongothai',
  },
  't-rama': {
    productId: 'sdm-ls-02',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_1007_b35511dd-5ca7-45c2-8774-7a38bf034ee6.jpg?v=1772877956',
    fallback: 'https://soojidaara.in/cdn/shop/files/IMG_4567.jpg?v=1797075464',
    objectPosition: '42% 0%',
    shortName: 'Rama',
  },
  't-bijoya': {
    productId: 'sdm-il-02',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_1004_7318fb1a-c77f-47d7-8685-13d4285e1aff.jpg?v=1772878146',
    fallback: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    objectPosition: 'center top',
    shortName: 'Bijoya',
  },
  't-shital': {
    productId: 'sdm-bs-02',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_1022_02ab839d-07b2-4b6c-b24e-622e50dff2a9.jpg?v=1772878258',
    fallback: 'https://soojidaara.in/cdn/shop/files/IMG_4741.jpg?v=1796992438',
    objectPosition: '50% 25%',
    shortName: 'Shital',
  },
  't-malavika': {
    productId: 'sdm-ks-06',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_1153.jpg?v=1772879017',
    fallback: 'https://soojidaara.in/cdn/shop/files/WhatsAppImage2026-12-04at11.11.36_1.jpg?v=1796710299',
    objectPosition: '50% 18%',
    shortName: 'Malavika',
  },
};

export function PatronVoices({ onQuickView }: PatronVoicesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex]);

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  const activeReview = TESTIMONIALS[activeIndex];
  const activeVisual = REVIEW_VISUALS[activeReview.id] ?? REVIEW_VISUALS['t-shefali'];
  const matchedProduct = PRODUCTS.find((p) => p.id === activeVisual.productId) ?? PRODUCTS[0];

  return (
    <section
      id="patron-letters"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="py-12 sm:py-16 lg:py-20 bg-[#F1EFE9] text-[#141413] border-b border-[#E6E3DD]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Clean Non-Colliding Header Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 pb-6 sm:pb-7 border-b border-[#DFDCD5]">
          <h2 className="font-editorial text-[1.5rem] min-[375px]:text-[1.7rem] sm:text-[2.75rem] text-[#141413] leading-tight whitespace-nowrap">
            Client Reviews
          </h2>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <span className="font-editorial text-xs min-[375px]:text-sm sm:text-base text-[#54524E] tabular-nums whitespace-nowrap mr-0.5 sm:mr-1">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="tactile-btn w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 sm:w-11 sm:h-11 bg-[#FCFBFA] border border-[#D4D0C8] flex items-center justify-center text-[#141413] hover:bg-[#141413] hover:text-[#F8F7F4] hover:border-[#141413] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="tactile-btn w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 sm:w-11 sm:h-11 bg-[#FCFBFA] border border-[#D4D0C8] flex items-center justify-center text-[#141413] hover:bg-[#141413] hover:text-[#F8F7F4] hover:border-[#141413] cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Sculpted Editorial Lookbook Review Stage */}
        <div className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          {/* Left 5 Cols — Full-Bleed Real Piece Portrait */}
          <div className="lg:col-span-5 flex flex-col bg-[#FCFBFA] border border-[#E6E3DD]">
            <button
              type="button"
              onClick={() => onQuickView(matchedProduct)}
              aria-label={`View ${matchedProduct.name}`}
              className="group relative aspect-[4/4.35] sm:aspect-[4/4.3] lg:aspect-[4/4.5] w-full bg-[#EFECE5] overflow-hidden text-left cursor-pointer"
            >
              {TESTIMONIALS.map((item, idx) => {
                const visual = REVIEW_VISUALS[item.id] ?? REVIEW_VISUALS['t-shefali'];
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      isActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                    }`}
                  >
                    <SafeImage
                      src={visual.image}
                      fallbackSrc={visual.fallback}
                      alt={`${item.author} wearing Sooji Daarada Mane`}
                      objectPosition={visual.objectPosition}
                      loading="eager"
                      className="editorial-img-zoom w-full h-full object-cover brightness-[1.02] contrast-[1.04] saturate-[1.05]"
                    />
                  </div>
                );
              })}
            </button>

            <div className="px-4 py-3.5 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-[#ECE9E2]">
              <p className="font-editorial text-base sm:text-lg text-[#141413] leading-snug">
                {activeReview.pieceAcquired}
              </p>
              <button
                type="button"
                onClick={() => onQuickView(matchedProduct)}
                className="nap-link text-[#141413] self-start sm:self-auto shrink-0 cursor-pointer"
              >
                <span>View Piece</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Right 7 Cols — Giant Airy Magazine Pull-Quote Stage */}
          <div className="lg:col-span-7 bg-[#FCFBFA] border border-[#E6E3DD] p-5 sm:p-10 lg:p-14 flex flex-col justify-between gap-7 sm:gap-10">
            <div key={activeReview.id} className="animate-modal-reveal">
              <div className="flex items-center gap-1.5 text-[#141413]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star
                    key={starIdx}
                    className="w-4 h-4 fill-[#141413] text-[#141413]"
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              <blockquote className="mt-5 sm:mt-7 font-serif-display italic font-light text-[1.35rem] sm:text-3xl lg:text-[2.15rem] leading-[1.42] sm:leading-[1.38] text-[#141413]">
                “{activeReview.quote}”
              </blockquote>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="font-editorial text-lg sm:text-2xl text-[#141413]">
                  {activeReview.author}
                </p>
                <span className="text-sm text-[#6E6B66]">{activeReview.location}</span>
              </div>
            </div>

            <div className="pt-5 sm:pt-6 border-t border-[#ECE9E2]">
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {TESTIMONIALS.map((item, idx) => {
                  const visual = REVIEW_VISUALS[item.id];
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`tactile-btn py-2.5 px-2 text-center border text-xs font-medium transition-all cursor-pointer truncate ${
                        isActive
                          ? 'bg-[#141413] text-[#F8F7F4] border-[#141413]'
                          : 'bg-[#F8F7F4] text-[#54524E] border-[#E6E3DD] hover:border-[#141413] hover:text-[#141413]'
                      }`}
                    >
                      {visual?.shortName ?? item.author.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
