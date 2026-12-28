import { useState } from 'react';
import { CRAFT_HOTSPOTS } from '../data/editorial';
import { SafeImage } from './SafeImage';

export function StitchAnatomy() {
  const [activeId, setActiveId] = useState(CRAFT_HOTSPOTS[0].id);
  const activeHotspot = CRAFT_HOTSPOTS.find((h) => h.id === activeId) ?? CRAFT_HOTSPOTS[0];

  return (
    <section
      id="craft"
      className="relative z-0 isolate py-12 sm:py-16 lg:py-20 bg-[#FCFBFA] text-[#141413] border-b border-[#E6E3DD]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="pb-6 sm:pb-7 border-b border-[#E6E3DD]">
          <h2 className="font-editorial text-[1.9rem] sm:text-[2.75rem] text-[#141413] leading-tight">
            Inside The Craft
          </h2>
        </div>

        <div className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-stretch">
          {/* Left 7 Cols — Interactive Embroidery Macro */}
          <div className="lg:col-span-7 relative bg-[#EFECE5] min-h-[290px] sm:min-h-[430px] lg:min-h-[470px] overflow-hidden border border-[#E2DFD8]">
            <SafeImage
              src="https://images.pexels.com/photos/6786953/pexels-photo-6786953.jpeg?auto=compress&w=1600"
              fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4553.jpg?v=1797074588"
              alt="Close-up of colorful geometric hand embroidery"
              objectPosition="center center"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover contrast-[1.08] saturate-[1.08]"
            />

            {CRAFT_HOTSPOTS.map((spot) => {
              const isActive = spot.id === activeId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveId(spot.id)}
                  onMouseEnter={() => setActiveId(spot.id)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`Inspect ${spot.name}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`absolute inset-0 rounded-full bg-white ${
                      isActive ? 'animate-stitch-pulse' : 'opacity-0'
                    }`}
                  />
                  <span
                    className={`relative flex items-center justify-center w-10 h-10 font-editorial text-sm border transition-all duration-200 ${
                      isActive
                        ? 'bg-[#141413] text-[#F8F7F4] border-white scale-110 shadow-lg'
                        : 'bg-[#FCFBFA]/94 text-[#141413] border-[#141413] hover:bg-[#141413] hover:text-white'
                    }`}
                  >
                    {spot.code}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 5 Cols — Clean Matte Detail Card */}
          <div className="lg:col-span-5 bg-[#F8F7F4] border border-[#E5E2DC] p-5 sm:p-9 flex flex-col justify-between">
            <div key={activeHotspot.id} className="animate-modal-reveal">
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#141413] leading-tight">
                {activeHotspot.name}
              </h3>

              <p className="mt-4 text-sm sm:text-[15px] leading-[1.85] text-[#4A4844] font-light">
                {activeHotspot.description}
              </p>

              <p className="mt-5 pt-5 border-t border-[#E6E3DD] text-sm text-[#141413] leading-relaxed">
                {activeHotspot.motifNote}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E6E3DD] grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CRAFT_HOTSPOTS.map((spot) => {
                const active = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`tactile-btn py-2.5 px-2 border text-center cursor-pointer ${
                      active
                        ? 'bg-[#141413] text-[#F8F7F4] border-[#141413]'
                        : 'bg-[#FCFBFA] text-[#54524E] border-[#E5E2DC] hover:border-[#141413] hover:text-[#141413]'
                    }`}
                  >
                    <span className="block text-xs font-medium truncate">
                      {spot.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
