import { BRAND_CONTACT } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ArtisanStoryProps {
  onOpenTrade: () => void;
}

const IMPACT_METRICS = [
  { figure: 'GI 134', title: 'Certified Craft' },
  { figure: '100%', title: 'Made By Hand' },
  { figure: 'Direct', title: 'Women Artisans' },
];

export function ArtisanStory({ onOpenTrade }: ArtisanStoryProps) {
  return (
    <section
      id="the-edit"
      className="py-14 sm:py-16 lg:py-20 bg-[#F8F7F4] text-[#141413] border-b border-[#E6E3DD]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-14 items-center">
          {/* Left Real Loom & Brocade Pair */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 aspect-[3/4.05] bg-[#EFECE5] overflow-hidden">
              <SafeImage
                src="https://images.pexels.com/photos/8207648/pexels-photo-8207648.jpeg?auto=compress&w=1600"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00076.jpg?v=1772876164"
                alt="Woman artisan weaving on a wooden handloom"
                objectPosition="center 22%"
                className="w-full h-full object-cover contrast-[1.06] saturate-[1.05]"
              />
            </div>
            <div className="col-span-5 aspect-[4/4.5] bg-[#EFECE5] overflow-hidden">
              <SafeImage
                src="https://images.pexels.com/photos/6167463/pexels-photo-6167463.jpeg?auto=compress&w=1600"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4865.jpg?v=1797246446"
                alt="Emerald silk weave with antique gold motifs"
                objectPosition="center center"
                className="w-full h-full object-cover contrast-[1.08] saturate-[1.08]"
              />
            </div>
          </div>

          {/* Right Clear Story */}
          <div className="lg:col-span-6">
            <h2 className="font-editorial text-3xl sm:text-[2.85rem] text-[#141413] leading-[1.08]">
              Our Story
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-[15px] leading-[1.85] text-[#54524E] font-light">
              <p>
                Born in the red-earth valley of Sandur, Karnataka,{' '}
                <strong className="text-[#141413] font-medium">Sooji Daarada Mane</strong> connects
                Banjara women artisans and North Karnataka weavers directly with customers around
                the world.
              </p>
              <p>
                Guided closely by Nirmala, every saree, blouse, and potli is checked stitch by
                stitch before it ships, keeping centuries-old tribal embroidery fair, dignified, and
                alive.
              </p>
            </div>

            <div className="mt-8 pt-7 border-t border-[#E6E3DD] grid grid-cols-3 gap-6">
              {IMPACT_METRICS.map((item) => (
                <div key={item.title}>
                  <p className="font-editorial text-3xl sm:text-4xl text-[#141413]">
                    {item.figure}
                  </p>
                  <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#6E6B66]">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-7">
              <button
                type="button"
                onClick={onOpenTrade}
                className="tactile-btn px-7 py-3.5 bg-[#141413] text-[#F8F7F4] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#333230] cursor-pointer"
              >
                Bridal &amp; Bulk Orders
              </button>
              <a
                href={`https://wa.me/${BRAND_CONTACT.phoneRaw}?text=${encodeURIComponent(
                  'Namaste Nirmala ji, I would like to book a live WhatsApp video preview with Sooji Daarada Mane.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="nap-link text-[#141413]"
              >
                Live WhatsApp Preview
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
