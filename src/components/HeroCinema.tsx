import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CollectionSlug } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeroCinemaProps {
  onSelectCollection: (slug: CollectionSlug) => void;
  onScrollToStory: () => void;
}

interface CampaignSpread {
  id: string;
  indexLabel: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  leftImage: string;
  leftPosition: string;
  leftAlt: string;
  rightImage: string;
  rightPosition: string;
  rightAlt: string;
  ctaLabel: string;
  targetCollection: CollectionSlug;
}

// 6 Exclusive Real Studio Campaign Portraits — Zero AI, Zero Repeats in Editorial Sections
const CAMPAIGN_SPREADS: CampaignSpread[] = [
  {
    id: 'spread-lambani',
    indexLabel: '01',
    tabLabel: 'Sandur Lambani',
    title: 'THE SANDUR EDIT',
    subtitle:
      'Handwoven Ilkal cottons and silk-border drapes hand-stitched by Banjara women artisans in Karnataka.',
    leftImage: 'https://soojidaara.in/cdn/shop/files/DSC00092.jpg?v=1772876157',
    leftPosition: 'center 20%',
    leftAlt: 'Sandur Lambani hand-embroidered saree drape',
    rightImage: 'https://soojidaara.in/cdn/shop/files/DSC00277.jpg?v=1772876123',
    rightPosition: 'center 18%',
    rightAlt: 'Vermilion and ochre Lambani saree studio portrait',
    ctaLabel: 'Explore The Collection',
    targetCollection: 'lambani-sarees',
  },
  {
    id: 'spread-kasuti',
    indexLabel: '02',
    tabLabel: 'Kasuti Silks',
    title: 'KASUTI ON SILK',
    subtitle:
      'Pure Kanjivaram mulberry silks embroidered entirely without knots, identical on both faces.',
    leftImage:
      'https://soojidaara.in/cdn/shop/files/EmbroideredSareeStudioPortrait.png?v=1796880429',
    leftPosition: 'center 14%',
    leftAlt: 'Off-White Kanjivaram Silk Kasuti Saree',
    rightImage:
      'https://soojidaara.in/cdn/shop/files/Elegant_Magenta_Saree_Portrait.png?v=1796725655',
    rightPosition: 'center 14%',
    rightAlt: 'Rani Magenta Kanjivaram Silk Kasuti Studio Portrait',
    ctaLabel: 'Discover Kasuti Silks',
    targetCollection: 'kasuti-sarees',
  },
  {
    id: 'spread-ilkal',
    indexLabel: '03',
    tabLabel: 'Ilkal & Molkalmuru',
    title: 'LOOM & NEEDLE',
    subtitle:
      'North Karnataka pit-loom weaves brought into quiet dialogue with freehand Sandur stitchcraft.',
    leftImage: 'https://soojidaara.in/cdn/shop/files/MustardSareeStudioPortrait.png?v=1796718719',
    leftPosition: 'center 14%',
    leftAlt: 'Mustard Gold Molkalmuru Silk Kasuti Studio Portrait',
    rightImage: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    rightPosition: 'center 18%',
    rightAlt: 'Ilkal Cotton Lambani Saree Studio Portrait',
    ctaLabel: 'Explore Ilkal Heritage',
    targetCollection: 'ilkal-heritage',
  },
];

export function HeroCinema({ onSelectCollection, onScrollToStory }: HeroCinemaProps) {
  const [activeIdx, setActiveIdx] = useState(0);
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

  return (
    <section id="hero" className="bg-[#F8F7F4]">
      <div className="relative w-full h-[74vh] min-h-[520px] max-h-[740px] bg-[#1C1A18] overflow-hidden">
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
          className="absolute inset-x-0 bottom-0 h-[56%] z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(12,11,10,0.84) 0%, rgba(12,11,10,0.36) 52%, transparent 100%)',
          }}
        />

        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous campaign spread"
          className="tactile-btn absolute left-5 sm:left-10 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-[#F8F7F4]/92 backdrop-blur-xs text-[#141413] flex items-center justify-center hover:bg-white cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next campaign spread"
          className="tactile-btn absolute right-5 sm:right-10 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-[#F8F7F4]/92 backdrop-blur-xs text-[#141413] flex items-center justify-center hover:bg-white cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <div className="absolute inset-x-0 bottom-0 z-30 pb-9 sm:pb-12 px-6 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.85rem] leading-[0.98] tracking-[0.07em] font-normal text-white">
              {spread.title}
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-xs sm:text-[14px] text-white/88 leading-[1.7] font-light">
              {spread.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onSelectCollection(spread.targetCollection)}
                className="tactile-btn px-8 py-3.5 bg-[#F8F7F4] text-[#141413] text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#141413] hover:text-[#F8F7F4] cursor-pointer"
              >
                {spread.ctaLabel}
              </button>
              <button
                type="button"
                onClick={onScrollToStory}
                className="tactile-btn px-7 py-3.5 border border-white/75 text-white text-[11px] font-medium uppercase tracking-[0.2em] hover:bg-[#F8F7F4] hover:text-[#141413] cursor-pointer"
              >
                The Sandur Story
              </button>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-7 sm:gap-12">
            {CAMPAIGN_SPREADS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`pb-1.5 text-[10px] uppercase tracking-[0.2em] border-b transition-all cursor-pointer ${
                    active
                      ? 'border-white text-white font-semibold'
                      : 'border-transparent text-white/55 hover:text-white'
                  }`}
                >
                  <span className="mr-1.5">{item.indexLabel}</span>
                  <span className="hidden sm:inline">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
