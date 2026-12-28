import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCTS, Product } from '../data/catalog';
import { TESTIMONIALS } from '../data/editorial';
import { SafeImage } from './SafeImage';

interface PatronVoicesProps {
  onQuickView: (product: Product) => void;
}

// 100% Real Full-Res Non-AI Brand Photography Matched to Each Collector
const PATRON_VISUALS: Record<
  string,
  {
    productId: string;
    image: string;
    fallback: string;
    objectPosition: string;
    initials: string;
  }
> = {
  't-shefali': {
    productId: 'sdm-ls-01',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4548.jpg?v=1797074589',
    fallback: 'https://soojidaara.in/cdn/shop/files/DSC00092.jpg?v=1772876157',
    objectPosition: 'center 20%',
    initials: 'SV',
  },
  't-poongothai': {
    productId: 'sdm-jp-02',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4762.jpg?v=1796894274',
    fallback: 'https://soojidaara.in/cdn/shop/files/IMG_4764.jpg?v=1796894274',
    objectPosition: 'center center',
    initials: 'PV',
  },
  't-rama': {
    productId: 'sdm-ls-02',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4567.jpg?v=1797075464',
    fallback: 'https://soojidaara.in/cdn/shop/files/IMG_4563.jpg?v=1797075461',
    objectPosition: 'center 20%',
    initials: 'RS',
  },
  't-bijoya': {
    productId: 'sdm-il-02',
    image: 'https://soojidaara.in/cdn/shop/files/WhatsAppImage2026-12-04at11.12.27_1.jpg?v=1796470553',
    fallback: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    objectPosition: 'center 18%',
    initials: 'BR',
  },
  't-shital': {
    productId: 'sdm-bs-02',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4741.jpg?v=1796992438',
    fallback: 'https://soojidaara.in/cdn/shop/files/IMG_4716.jpg?v=1796987223',
    objectPosition: 'center 22%',
    initials: 'SS',
  },
  't-malavika': {
    productId: 'sdm-ls-04',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4106_600x.jpg?v=1796891443',
    fallback: 'https://soojidaara.in/cdn/shop/files/IMG_4210.jpg?v=1796816902',
    objectPosition: 'center 20%',
    initials: 'MR',
  },
};

export function PatronVoices({ onQuickView }: PatronVoicesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePatron = TESTIMONIALS[activeIndex];
  const activeVisual = PATRON_VISUALS[activePatron.id] ?? PATRON_VISUALS['t-shefali'];
  const matchedProduct = PRODUCTS.find((p) => p.id === activeVisual.productId) ?? PRODUCTS[0];

  return (
    <section
      id="patron-letters"
      className="py-14 sm:py-18 lg:py-20 bg-[#F1EFE9] text-[#141413] border-b border-[#E6E3DD]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-[#DFDCD5]">
          <h2 className="font-editorial text-3xl sm:text-[2.65rem] text-[#141413] leading-tight">
            Worn &amp; Cherished
          </h2>
          <p className="max-w-md text-xs sm:text-sm text-[#54524E] leading-relaxed font-light">
            Real notes from collectors across Pune, Colombo, Bengaluru, Chennai, Mumbai, and
            Hyderabad. Select any note to see the piece behind it.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Left 5 Cols — Live Cross-Dissolving Real Piece Portrait */}
          <div className="lg:col-span-5 lg:sticky lg:top-[132px]">
            <div className="bg-[#FCFBFA] border border-[#E5E2DC] p-3.5 sm:p-4">
              <div className="relative aspect-[4/4.85] bg-[#1C1A18] overflow-hidden">
                {TESTIMONIALS.map((item, idx) => {
                  const vis = PATRON_VISUALS[item.id] ?? PATRON_VISUALS['t-shefali'];
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={item.id}
                      className={`absolute inset-0 transition-opacity duration-600 ease-out ${
                        isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      <SafeImage
                        src={vis.image}
                        fallbackSrc={vis.fallback}
                        alt={item.pieceAcquired}
                        objectPosition={vis.objectPosition}
                        loading="eager"
                        className="w-full h-full object-cover contrast-[1.07] saturate-[1.08]"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="pt-5 pb-2 px-1.5 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#787570]">
                    {activePatron.author.split('-')[0]} · {activePatron.location}
                  </p>
                  <p className="mt-1.5 font-serif-display text-2xl text-[#141413] truncate">
                    {activePatron.pieceAcquired}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onQuickView(matchedProduct)}
                  className="tactile-btn shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#141413] text-[#F8F7F4] text-[10px] font-semibold uppercase tracking-[0.16em] hover:bg-[#333230] cursor-pointer"
                >
                  <span>Inspect</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>

          {/* Right 7 Cols — 6 Uniform Matte Collector Cards (Tight, Sculpted Spacing) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const vis = PATRON_VISUALS[item.id] ?? PATRON_VISUALS['t-shefali'];
              const linkedProduct = PRODUCTS.find((p) => p.id === vis.productId) ?? PRODUCTS[0];

              return (
                <article
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`tactile-btn p-6 border flex flex-col justify-between cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#141413] text-[#F8F7F4] border-[#141413]'
                      : 'bg-[#FCFBFA] text-[#141413] border-[#E5E2DC] hover:border-[#BDB9B0]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center font-editorial text-xs shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-[#F8F7F4] text-[#141413]'
                              : 'bg-[#F1EFE9] text-[#141413]'
                          }`}
                        >
                          {vis.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold tracking-[0.04em] truncate">
                            {item.author}
                          </p>
                          <p
                            className={`text-[10px] uppercase tracking-[0.16em] truncate mt-0.5 ${
                              isSelected ? 'text-[#C8C5BE]' : 'text-[#787570]'
                            }`}
                          >
                            {item.location}
                          </p>
                        </div>
                      </div>

                      <span className="text-[10px] font-medium tracking-[0.18em] shrink-0 text-[#A6A29A]">
                        0{idx + 1}
                      </span>
                    </div>

                    <blockquote
                      className={`font-serif-display text-[1.22rem] leading-[1.52] font-light ${
                        isSelected ? 'text-[#F8F7F4]' : 'text-[#1F1E1C]'
                      }`}
                    >
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <div
                    className={`mt-6 pt-4 border-t flex items-center justify-between gap-2 ${
                      isSelected ? 'border-white/12' : 'border-[#ECE9E3]'
                    }`}
                  >
                    <span
                      className={`text-[10px] uppercase tracking-[0.14em] truncate ${
                        isSelected ? 'text-[#C8C5BE]' : 'text-[#787570]'
                      }`}
                    >
                      {item.pieceAcquired}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(linkedProduct);
                      }}
                      className={`text-[10px] font-semibold uppercase tracking-[0.14em] shrink-0 underline underline-offset-4 cursor-pointer ${
                        isSelected ? 'text-[#F8F7F4]' : 'text-[#141413]'
                      }`}
                    >
                      View
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
