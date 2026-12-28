import { SafeImage } from './SafeImage';

interface MaisonManifestoProps {
  onExploreChapters: () => void;
}

export function MaisonManifesto({ onExploreChapters }: MaisonManifestoProps) {
  return (
    <section
      id="manifesto"
      className="py-12 sm:py-16 lg:py-20 bg-[#F8F7F4] border-b border-[#E6E3DD]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Mobile & Tablet Compact Editorial Spread (Quote First + Tight 2-Col Visual Diptych) */}
        <div className="lg:hidden space-y-8">
          <div className="text-center px-1">
            <h2 className="font-serif-display italic font-light text-[1.65rem] sm:text-[2.25rem] leading-[1.34] text-[#141413]">
              “In the red hills of Sandur, a saree is never factory-made. Every stitch and tiny
              mirror is placed by hand by women keeping centuries of craft alive.”
            </h2>

            <p className="mt-4 max-w-md mx-auto text-sm leading-[1.75] text-[#54524E] font-light">
              Handmade directly by Banjara and Kasuti women artisans in Karnataka. No middlemen, no
              printed patterns, and rarely more than one piece in any shade.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={onExploreChapters}
                className="nap-link text-[#141413] cursor-pointer"
              >
                Explore Collections
              </button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3 items-stretch">
            <div className="col-span-6 aspect-[3/4.1] bg-[#EFECE5] overflow-hidden">
              <SafeImage
                src="https://images.pexels.com/photos/33101418/pexels-photo-33101418/free-photo-of-intricate-details-of-traditional-indian-bridal-lehenga.jpeg?auto=compress&w=1600"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00076.jpg?v=1772876164"
                alt="Intricate crimson and gold Indian hand embroidery"
                objectPosition="center center"
                loading="eager"
                className="w-full h-full object-cover contrast-[1.06] saturate-[1.06]"
              />
            </div>
            <div className="col-span-6 flex flex-col gap-3">
              <div className="flex-1 bg-[#EFECE5] overflow-hidden">
                <SafeImage
                  src="https://images.pexels.com/photos/27575104/pexels-photo-27575104/free-photo-of-traditional-attire.jpeg?auto=compress&w=1600"
                  fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00165.jpg?v=1772876147"
                  alt="Magenta silk saree with emerald and gold border"
                  objectPosition="center 35%"
                  loading="eager"
                  className="w-full h-full object-cover contrast-[1.05] saturate-[1.06]"
                />
              </div>
              <div className="aspect-[16/9] bg-[#EFECE5] overflow-hidden">
                <SafeImage
                  src="https://images.pexels.com/photos/39081600/pexels-photo-39081600/free-photo-of-colorful-sewing-threads-and-bobbins-on-wooden-table.jpeg?auto=compress&w=1600"
                  fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4224.jpg?v=1796817655"
                  alt="Dyed embroidery thread spools on wooden table"
                  objectPosition="center center"
                  loading="eager"
                  className="w-full h-full object-cover contrast-[1.06] saturate-[1.08]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Desktop 12-Column Editorial Spread */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-3">
            <div className="aspect-[3/4.1] bg-[#EFECE5] overflow-hidden">
              <SafeImage
                src="https://images.pexels.com/photos/33101418/pexels-photo-33101418/free-photo-of-intricate-details-of-traditional-indian-bridal-lehenga.jpeg?auto=compress&w=1600"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00076.jpg?v=1772876164"
                alt="Intricate crimson and gold Indian hand embroidery"
                objectPosition="center center"
                className="w-full h-full object-cover contrast-[1.06] saturate-[1.06]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 px-8 text-center">
            <h2 className="font-serif-display italic font-light text-[2.45rem] xl:text-[2.75rem] leading-[1.3] text-[#141413]">
              “In the red hills of Sandur, a saree is never factory-made. Every stitch and tiny
              mirror is placed by hand by women keeping centuries of craft alive.”
            </h2>

            <p className="mt-5 max-w-md mx-auto text-sm leading-[1.8] text-[#54524E] font-light">
              Handmade directly by Banjara and Kasuti women artisans in Karnataka. No middlemen, no
              printed patterns, and rarely more than one piece in any shade.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onExploreChapters}
                className="nap-link text-[#141413] cursor-pointer"
              >
                Explore Collections
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <div className="aspect-[4/3.7] bg-[#EFECE5] overflow-hidden">
              <SafeImage
                src="https://images.pexels.com/photos/27575104/pexels-photo-27575104/free-photo-of-traditional-attire.jpeg?auto=compress&w=1600"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00165.jpg?v=1772876147"
                alt="Magenta silk saree with emerald and gold border"
                objectPosition="center 35%"
                className="w-full h-full object-cover contrast-[1.05] saturate-[1.06]"
              />
            </div>
            <div className="aspect-[16/9.5] bg-[#EFECE5] overflow-hidden">
              <SafeImage
                src="https://images.pexels.com/photos/39081600/pexels-photo-39081600/free-photo-of-colorful-sewing-threads-and-bobbins-on-wooden-table.jpeg?auto=compress&w=1600"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4224.jpg?v=1796817655"
                alt="Dyed embroidery thread spools on wooden table"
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
