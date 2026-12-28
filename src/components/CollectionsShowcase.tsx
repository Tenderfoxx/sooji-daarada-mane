import { CollectionSlug } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface CollectionsShowcaseProps {
  onSelectCollection: (slug: CollectionSlug) => void;
}

// Distinct Asymmetric Editorial Spread — Unique Real Photos, Zero Repeating 3-Card Row
export function CollectionsShowcase({ onSelectCollection }: CollectionsShowcaseProps) {
  return (
    <section id="collections" className="py-20 sm:py-28 bg-[#F8F7F4] border-b border-[#E6E3DD]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Wide 7-Col Editorial Plate — Deep Indigo Kasuti Silk */}
          <article className="lg:col-span-7 group flex flex-col">
            <button
              type="button"
              onClick={() => onSelectCollection('kasuti-sarees')}
              className="block w-full aspect-[4/4.2] bg-[#1C1A18] overflow-hidden text-left cursor-pointer"
            >
              <SafeImage
                src="https://soojidaara.in/cdn/shop/files/IMG_4325.jpg?v=1796890799"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4323.jpg?v=1796890799"
                alt="Midnight indigo silk saree with reversible Karnataka Kasuti hand embroidery"
                objectPosition="center 22%"
                className="editorial-img-zoom w-full h-full object-cover contrast-[1.08] saturate-[1.1]"
              />
            </button>

            <div className="pt-6 max-w-lg">
              <h2 className="font-editorial text-3xl sm:text-[2.35rem] leading-tight text-[#141413]">
                Karnataka Kasuti on Silk
              </h2>
              <p className="mt-3 text-xs sm:text-sm leading-[1.85] text-[#54524E] font-light">
                Temple gopurams and sacred chariots hand-counted without knots across Kanjivaram,
                Molkalmuru, and deep indigo silks.
              </p>
              <button
                type="button"
                onClick={() => onSelectCollection('kasuti-sarees')}
                className="nap-link mt-6 text-[#141413] cursor-pointer"
              >
                Explore Kasuti Silks
              </button>
            </div>
          </article>

          {/* Right Offset 5-Col Sculptural Column — Sindoor Red Ilkal & Blouses */}
          <div className="lg:col-span-5 flex flex-col gap-12 lg:pt-14">
            <article className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectCollection('ilkal-heritage')}
                className="block w-full aspect-[4/4.4] bg-[#1C1A18] overflow-hidden text-left cursor-pointer"
              >
                <SafeImage
                  src="https://soojidaara.in/cdn/shop/files/WhatsApp_Image_2026-12-13_at_18.23.59_1.jpg?v=1797230727"
                  fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047"
                  alt="Sindoor red Ilkal handloom cotton saree paired with stitched Lambani blouse"
                  objectPosition="center 18%"
                  className="editorial-img-zoom w-full h-full object-cover contrast-[1.08] saturate-[1.1]"
                />
              </button>

              <div className="pt-5">
                <h2 className="font-editorial text-2xl sm:text-[1.95rem] leading-tight text-[#141413]">
                  Ilkal Pit-Loom &amp; Lambani
                </h2>
                <p className="mt-2.5 text-xs sm:text-sm leading-[1.85] text-[#54524E] font-light">
                  North Karnataka Tope Teni warps and crimson silk borders met by freehand Sandur
                  stitchwork.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectCollection('ilkal-heritage')}
                  className="nap-link mt-5 text-[#141413] cursor-pointer"
                >
                  Explore Ilkal Heritage
                </button>
              </div>
            </article>

            {/* Compact Hairline Quick Index for Separates & Adornments */}
            <div className="pt-8 border-t border-[#E6E3DD] grid grid-cols-2 gap-6">
              <button
                type="button"
                onClick={() => onSelectCollection('blouses-suits')}
                className="group text-left cursor-pointer"
              >
                <div className="aspect-[4/3.4] bg-[#1C1A18] overflow-hidden">
                  <SafeImage
                    src="https://soojidaara.in/cdn/shop/files/IMG_4745.jpg?v=1796991755"
                    fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4716.jpg?v=1796987223"
                    alt="Hand-embroidered Sandur Lambani blouse"
                    objectPosition="center 22%"
                    className="editorial-img-zoom w-full h-full object-cover contrast-[1.07] saturate-[1.08]"
                  />
                </div>
                <p className="mt-3 font-editorial text-lg text-[#141413] group-hover:underline underline-offset-4">
                  Blouses &amp; Separates
                </p>
              </button>

              <button
                type="button"
                onClick={() => onSelectCollection('jewelry-potlis')}
                className="group text-left cursor-pointer"
              >
                <div className="aspect-[4/3.4] bg-[#1C1A18] overflow-hidden">
                  <SafeImage
                    src="https://soojidaara.in/cdn/shop/files/IMG_4855.jpg?v=1797246446"
                    fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4865.jpg?v=1797246446"
                    alt="Hand-embroidered Lambani mirrorwork potli bag"
                    objectPosition="center center"
                    className="editorial-img-zoom w-full h-full object-cover contrast-[1.08] saturate-[1.08]"
                  />
                </div>
                <p className="mt-3 font-editorial text-lg text-[#141413] group-hover:underline underline-offset-4">
                  Potlis &amp; Jewelry
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
