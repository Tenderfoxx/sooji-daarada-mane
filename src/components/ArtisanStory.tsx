import { BRAND_CONTACT } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ArtisanStoryProps {
  onOpenTrade: () => void;
}

const IMPACT_METRICS = [
  { figure: 'GI 134', title: 'Sandur Heritage' },
  { figure: '45–140h', title: 'Hours By Hand' },
  { figure: '100%', title: 'Women Collective' },
];

// Aesthetic Documentary Handloom & Brocade Photography (Real, Non-AI)
export function ArtisanStory({ onOpenTrade }: ArtisanStoryProps) {
  return (
    <section
      id="the-edit"
      className="py-14 sm:py-18 lg:py-20 bg-[#FCFBFA] text-[#141413] border-b border-[#E6E3DD]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-14 items-center">
          {/* Left Real Documentary Loom + Silk Brocade Photography Pair */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 aspect-[3/4.05] bg-[#1C1A18] overflow-hidden">
              <SafeImage
                src="https://images.pexels.com/photos/8207648/pexels-photo-8207648.jpeg?auto=compress&w=1600"
                fallbackSrc="https://soojidaara.in/cdn/shop/files/DSC00076.jpg?v=1772876164"
                alt="Indian woman artisan weaving on a traditional wooden handloom"
                objectPosition="center 22%"
                className="w-full h-full object-cover contrast-[1.06] saturate-[1.05]"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="aspect-[4/4.2] bg-[#1C1A18] overflow-hidden">
                <SafeImage
                  src="https://images.pexels.com/photos/6167463/pexels-photo-6167463.jpeg?auto=compress&w=1600"
                  fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4865.jpg?v=1797246446"
                  alt="Emerald-teal handwoven silk brocade with antique gold zari motifs"
                  objectPosition="center center"
                  className="w-full h-full object-cover contrast-[1.08] saturate-[1.08]"
                />
              </div>
              <p className="font-kannada text-sm text-[#54524E]">{BRAND_CONTACT.kannadaName}</p>
            </div>
          </div>

          {/* Right Documentary Monologue */}
          <div className="lg:col-span-6">
            <h2 className="font-editorial text-3xl sm:text-[2.85rem] text-[#141413] leading-[1.08]">
              The House of Needle &amp; Thread
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-[1.85] text-[#54524E] font-light">
              <p>
                Born in the red-earth valley of Sandur, Karnataka,{' '}
                <strong className="text-[#141413] font-medium">Sooji Daarada Mane</strong> connects
                rural Banjara women artisans and North Karnataka pit-loom weavers directly with
                patrons worldwide.
              </p>
              <p>
                Guided closely by Nirmala, every drape and potli is inspected thread by thread
                before leaving our house, keeping centuries-old tribal needlework dignified and
                alive for the next generation.
              </p>
            </div>

            <div className="mt-7 pt-7 border-t border-[#E6E3DD] grid grid-cols-3 gap-6">
              {IMPACT_METRICS.map((item) => (
                <div key={item.title}>
                  <p className="font-editorial text-3xl sm:text-4xl text-[#141413]">
                    {item.figure}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#787570]">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-7">
              <button
                type="button"
                onClick={onOpenTrade}
                className="tactile-btn px-7 py-3.5 bg-[#141413] text-[#F8F7F4] text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-[#333230] cursor-pointer"
              >
                Bridal &amp; Boutique Commissions
              </button>
              <a
                href={`https://wa.me/${BRAND_CONTACT.phoneRaw}?text=${encodeURIComponent(
                  'Namaste Nirmala ji, I would like to schedule a private WhatsApp drape preview with Sooji Daarada Mane.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="nap-link text-[#141413]"
              >
                Book Live WhatsApp Preview
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
