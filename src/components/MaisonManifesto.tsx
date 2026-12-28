import { BRAND_CONTACT } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface MaisonManifestoProps {
  onExploreChapters: () => void;
}

// 100% Real Non-AI High-Contrast Brand Photography Exclusive to Manifesto Spread
export function MaisonManifesto({ onExploreChapters }: MaisonManifestoProps) {
  return (
    <section className="py-24 sm:py-32 bg-[#F8F7F4] border-b border-[#E6E3DD]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left High-Contrast Real Indigo Khana Kasuti Plate */}
          <div className="lg:col-span-3">
            <div className="aspect-[3/4.3] bg-[#1D1B19] overflow-hidden">
              <SafeImage
                src="https://soojidaara.in/cdn/shop/files/IMG_4284.jpg?v=1796885517"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4286.jpg?v=1796885517"
                alt="Deep indigo handloom Khana silk-cotton saree with fine Kasuti handwork"
                objectPosition="center 22%"
                className="w-full h-full object-cover contrast-[1.08] saturate-[1.1]"
              />
            </div>
          </div>

          {/* Center Clean Monologue — Excessive Subheadings Stripped */}
          <div className="lg:col-span-6 px-2 sm:px-6 lg:px-10 text-center">
            <p className="font-kannada text-base text-[#54524E]">{BRAND_CONTACT.kannadaName}</p>

            <h2 className="mt-6 font-serif-display italic font-light text-[1.9rem] sm:text-[2.55rem] xl:text-[2.9rem] leading-[1.3] text-[#141413]">
              “In the iron-red hills of Sandur, a saree is never manufactured. It is remembered,
              stitch by freehand stitch and mirror by hand-caged mirror, by women whose needles
              carry centuries of living geometry.”
            </h2>

            <p className="mt-7 max-w-md mx-auto text-xs sm:text-sm leading-[1.9] text-[#54524E] font-light">
              Direct from Banjara and Kasuti women artisans across North Karnataka. No middlemen,
              no printed stencils, and rarely more than one drape in any palette.
            </p>

            <div className="mt-9">
              <button
                type="button"
                onClick={onExploreChapters}
                className="nap-link text-[#141413] cursor-pointer"
              >
                Explore New Arrivals
              </button>
            </div>
          </div>

          {/* Right Offset Real Dual Craft Study (Zero AI, Rich Jewel Contrast) */}
          <div className="lg:col-span-3 flex flex-col gap-4 lg:pt-10">
            <div className="aspect-[4/4.6] bg-[#1D1B19] overflow-hidden">
              <SafeImage
                src="https://soojidaara.in/cdn/shop/files/DSC00165.jpg?v=1772876147"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00192.jpg?v=1772876139"
                alt="Handloom silk studio portrait from Sooji Daarada Mane"
                objectPosition="center 16%"
                className="w-full h-full object-cover contrast-[1.07] saturate-[1.08]"
              />
            </div>
            <div className="aspect-[16/9.5] bg-[#1D1B19] overflow-hidden">
              <SafeImage
                src="https://soojidaara.in/cdn/shop/files/IMG_4224.jpg?v=1796817655"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4226.jpg?v=1796817655"
                alt="Close-up macro of real hand-stitched Sandur Lambani embroidery"
                objectPosition="center center"
                className="w-full h-full object-cover contrast-[1.1] saturate-[1.12]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
