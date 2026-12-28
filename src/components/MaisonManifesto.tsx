import { BRAND_CONTACT } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface MaisonManifestoProps {
  onExploreChapters: () => void;
}

// Aesthetic Real Editorial Photography (Non-AI) + Taut Balanced Vertical Proportions
export function MaisonManifesto({ onExploreChapters }: MaisonManifestoProps) {
  return (
    <section className="py-14 sm:py-18 lg:py-20 bg-[#F8F7F4] border-b border-[#E6E3DD]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left High-Contrast Real Hand-Embroidery Detail Portrait */}
          <div className="lg:col-span-3">
            <div className="aspect-[3/4.1] bg-[#1C1A18] overflow-hidden">
              <SafeImage
                src="https://images.pexels.com/photos/33101418/pexels-photo-33101418/free-photo-of-intricate-details-of-traditional-indian-bridal-lehenga.jpeg?auto=compress&w=1600"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4284.jpg?v=1796885517"
                alt="Intricate crimson and antique gold Indian hand embroidery and tassels"
                objectPosition="center center"
                className="w-full h-full object-cover contrast-[1.06] saturate-[1.06]"
              />
            </div>
          </div>

          {/* Center Clean Sculpted Quote Column */}
          <div className="lg:col-span-6 px-2 sm:px-6 lg:px-8 text-center">
            <p className="font-kannada text-sm sm:text-base text-[#66635D]">
              {BRAND_CONTACT.kannadaName}
            </p>

            <h2 className="mt-4 font-serif-display italic font-light text-[1.85rem] sm:text-[2.45rem] xl:text-[2.75rem] leading-[1.3] text-[#141413]">
              “In the iron-red hills of Sandur, a saree is never manufactured. It is remembered,
              stitch by freehand stitch and mirror by hand-caged mirror, by women whose needles
              carry centuries of living geometry.”
            </h2>

            <p className="mt-5 max-w-md mx-auto text-xs sm:text-sm leading-[1.85] text-[#54524E] font-light">
              Direct from Banjara and Kasuti women artisans across North Karnataka. No middlemen,
              no printed stencils, and rarely more than one drape in any palette.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onExploreChapters}
                className="nap-link text-[#141413] cursor-pointer"
              >
                Explore New Arrivals
              </button>
            </div>
          </div>

          {/* Right Balanced Dual Craft Plates (Zero Dead Top Offset) */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <div className="aspect-[4/3.7] bg-[#1C1A18] overflow-hidden">
              <SafeImage
                src="https://images.pexels.com/photos/27575104/pexels-photo-27575104/free-photo-of-traditional-attire.jpeg?auto=compress&w=1600"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00165.jpg?v=1772876147"
                alt="Luminous magenta silk saree with emerald and gold zari border in warm light"
                objectPosition="center 35%"
                className="w-full h-full object-cover contrast-[1.05] saturate-[1.06]"
              />
            </div>
            <div className="aspect-[16/9.5] bg-[#1C1A18] overflow-hidden">
              <SafeImage
                src="https://images.pexels.com/photos/39081600/pexels-photo-39081600/free-photo-of-colorful-sewing-threads-and-bobbins-on-wooden-table.jpeg?auto=compress&w=1600"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4224.jpg?v=1796817655"
                alt="Natural dyed embroidery thread spools and bobbins on dark timber"
                objectPosition="center center"
                className="w-full h-full object-cover contrast-[1.06] saturate-[1.08]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
