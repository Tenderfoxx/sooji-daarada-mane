import { TouchEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CollectionSlug } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeroCinemaProps {
  onEnterShop: (slug?: CollectionSlug) => void;
  onScrollToStory: () => void;
}

interface CampaignSpread {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  leftImage: string;
  leftPosition: string;
  leftAlt: string;
  rightImage: string;
  rightPosition: string;
  rightAlt: string;
  targetCollection: CollectionSlug;
}

const CAMPAIGN_SPREADS: CampaignSpread[] = [
  {
    id: 'spread-lambani',
    tabLabel: 'Lambani',
    title: 'THE SANDUR EDIT',
    subtitle: 'Hand-stitched Lambani sarees crafted by women artisans in Sandur, Karnataka.',
    leftImage: 'https://soojidaara.in/cdn/shop/files/DSC00092.jpg?v=1772876157',
    leftPosition: 'center 20%',
    leftAlt: 'Sandur Lambani hand-embroidered saree drape',
    rightImage: 'https://soojidaara.in/cdn/shop/files/DSC00277.jpg?v=1772876123',
    rightPosition: 'center 18%',
    rightAlt: 'Vermilion and ochre Lambani saree studio portrait',
    targetCollection: 'lambani-sarees',
  },
  {
    id: 'spread-kasuti',
    tabLabel: 'Kasuti Silks',
    title: 'KASUTI SILKS',
    subtitle: 'Pure Kanjivaram and Molkalmuru silks finished with knot-free hand embroidery.',
    leftImage:
      'https://soojidaara.in/cdn/shop/files/EmbroideredSareeStudioPortrait.png?v=1796880429',
    leftPosition: 'center 14%',
    leftAlt: 'Ivory Kanjivaram Silk Kasuti Saree',
    rightImage:
      'https://soojidaara.in/cdn/shop/files/Elegant_Magenta_Saree_Portrait.png?v=1796725655',
    rightPosition: 'center 14%',
    rightAlt: 'Rani Magenta Kanjivaram Silk Kasuti Studio Portrait',
    targetCollection: 'kasuti-sarees',
  },
  {
    id: 'spread-ilkal',
    tabLabel: 'Ilkal Weaves',
    title: 'HANDLOOM HERITAGE',
    subtitle: 'Authentic North Karnataka handlooms crafted slowly by hand, one piece at a time.',
    leftImage: 'https://soojidaara.in/cdn/shop/files/MustardSareeStudioPortrait.png?v=1796718719',
    leftPosition: 'center 14%',
    leftAlt: 'Mustard Gold Molkalmuru Silk Kasuti Studio Portrait',
    rightImage: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    rightPosition: 'center 18%',
    rightAlt: 'Ilkal Cotton Lambani Saree Studio Portrait',
    targetCollection: 'ilkal-heritage',
  },
];

export function HeroCinema({ onEnterShop, onScrollToStory }: HeroCinemaProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const spread = CAMPAIGN_SPREADS[activeIdx];

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CAMPAIGN_SPREADS.length);
    }, 8000);
    return () => window.clearInterval(id);
  }, [activeIdx]);

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + CAMPAIGN_SPREADS.length) % CAMPAIGN_SPREADS.length);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % CAMPAIGN_SPREADS.length);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const diffX = touchStartX.current - endX;
    const diffY = touchStartY.current - endY;
    // Only change slide on intentional horizontal swipe (never during vertical scroll)
    if (Math.abs(diffX) > 55 && Math.abs(diffX) > Math.abs(diffY) * 1.4) {
      if (diffX > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <section id="hero" className="relative z-0 isolate w-full bg-[#F8F7F4]">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full h-[calc(100svh-121px)] min-h-[460px] max-h-[620px] md:h-[78vh] md:min-h-[540px] md:max-h-[780px] bg-[#1C1A18] overflow-hidden"
      >
        {CAMPAIGN_SPREADS.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={item.id}
              className={`absolute inset-0 grid grid-cols-1 md:grid-cols-2 gap-[2px] bg-[#F8F7F4] transition-opacity duration-900 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div className="relative h-full w-full overflow-hidden bg-[#1C1A18]">
                <SafeImage
                  src={item.leftImage}
                  fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00076.jpg?v=1772876164"
                  alt={item.leftAlt}
                  objectPosition={item.leftPosition}
                  loading="eager"
                  className="w-full h-full object-cover contrast-[1.06] saturate-[1.07]"
                />
              </div>

              <div className="hidden md:block relative h-full w-full overflow-hidden bg-[#1C1A18]">
                <SafeImage
                  src={item.rightImage}
                  fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00192.jpg?v=1772876139"
                  alt={item.rightAlt}
                  objectPosition={item.rightPosition}
                  loading="eager"
                  className="w-full h-full object-cover contrast-[1.06] saturate-[1.07]"
                />
              </div>
            </div>
          );
        })}

        <div
          className="absolute inset-x-0 bottom-0 h-[62%] md:h-[58%] z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(12,11,10,0.88) 0%, rgba(12,11,10,0.42) 55%, transparent 100%)',
          }}
        />

        {/* Desktop-only Side Arrows (Zero Mobile Text Collision; Mobile Supports Swipe + Tabs) */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous campaign spread"
          className="tactile-btn hidden md:flex absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-[#F8F7F4]/92 backdrop-blur-xs text-[#141413] items-center justify-center hover:bg-white cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next campaign spread"
          className="tactile-btn hidden md:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-[#F8F7F4]/92 backdrop-blur-xs text-[#141413] items-center justify-center hover:bg-white cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <div className="absolute inset-x-0 bottom-0 z-30 pb-6 sm:pb-12 px-5 sm:px-6 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-editorial text-[clamp(1.75rem,8vw,2.35rem)] sm:text-5xl lg:text-[4.9rem] leading-[1.05] tracking-[0.05em] sm:tracking-[0.06em] font-normal text-white">
              {spread.title}
            </h1>
            <p className="mt-2.5 sm:mt-3.5 max-w-md sm:max-w-xl mx-auto text-[13px] sm:text-[14px] text-white/88 leading-[1.6] sm:leading-[1.7] font-light">
              {spread.subtitle}
            </p>

            {/* Sculpted Magnetic SHOP NOW Focal Action */}
            <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={() => onEnterShop('all')}
                className="shop-now-hero tactile-btn group relative overflow-hidden inline-flex items-center justify-center gap-2 sm:gap-3.5 px-6 sm:px-11 py-3.5 sm:py-[17px] bg-[#F8F7F4] border border-[#F8F7F4] text-[#141413] text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.24em] shadow-[0_20px_50px_-14px_rgba(0,0,0,0.65)] cursor-pointer whitespace-nowrap"
              >
                <span className="relative z-10">Shop Now</span>
                <ArrowRight
                  className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                  strokeWidth={1.75}
                />
              </button>

              <button
                type="button"
                onClick={onScrollToStory}
                className="tactile-btn px-4 sm:px-7 py-3.5 sm:py-4 border border-white/75 text-white text-xs font-medium uppercase tracking-[0.14em] sm:tracking-[0.18em] hover:bg-[#F8F7F4] hover:text-[#141413] cursor-pointer whitespace-nowrap"
              >
                Our Story
              </button>
            </div>
          </div>

          <div className="mt-5 sm:mt-8 flex items-center justify-center gap-4 sm:gap-12">
            {CAMPAIGN_SPREADS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`pb-1.5 text-[11px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.16em] border-b transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-white text-white font-semibold'
                      : 'border-transparent text-white/65 hover:text-white'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
