import { useState } from 'react';
import { CRAFT_HOTSPOTS } from '../data/editorial';
import { SafeImage } from './SafeImage';

// Soft Matte Linen Surface (No jarring black section) + Rich Macro Geometric Embroidery Photograph
export function StitchAnatomy() {
  const [activeId, setActiveId] = useState(CRAFT_HOTSPOTS[0].id);
  const activeHotspot = CRAFT_HOTSPOTS.find((h) => h.id === activeId) ?? CRAFT_HOTSPOTS[0];

  return (
    <section
      id="craft"
      className="py-14 sm:py-18 lg:py-20 bg-[#F1EFE9] text-[#141413] border-b border-[#E6E3DD]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <h2 className="font-editorial text-3xl sm:text-[2.65rem] text-[#141413] leading-tight">
            Anatomy of a Sandur Saree
          </h2>
          <p className="max-w-md text-xs sm:text-sm text-[#54524E] leading-relaxed font-light">
            Select any numbered marker on the textile macro to examine the four traditional
            disciplines stitched by hand.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
          {/* Left 7 Cols — Rich High-Contrast Real Geometric Embroidery Macro */}
          <div className="lg:col-span-7 relative bg-[#1C1A18] min-h-[360px] sm:min-h-[430px] lg:min-h-[480px] overflow-hidden border border-[#E2DFD8]">
            <SafeImage
              src="https://images.pexels.com/photos/6786953/pexels-photo-6786953.jpeg?auto=compress&w=1600"
              fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4553.jpg?v=1797074588"
              alt="Macro close-up of dense geometric hand-stitched embroidery in ochre, crimson, blue, and ivory"
              objectPosition="center center"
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
                    className={`relative flex items-center justify-center w-9 h-9 font-editorial text-xs border transition-all duration-200 ${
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

          {/* Right 5 Cols — Clean Matte White Specification Card (Uniform borders, zero side lines) */}
          <div className="lg:col-span-5 bg-[#FCFBFA] border border-[#E5E2DC] p-7 sm:p-9 flex flex-col justify-between">
            <div key={activeHotspot.id} className="animate-modal-reveal">
              <div className="flex items-baseline justify-between pb-4 border-b border-[#ECE9E3]">
                <span className="font-editorial text-sm tracking-[0.18em] text-[#54524E]">
                  {activeHotspot.code} / IV
                </span>
                <span className="font-kannada text-xs text-[#787570]">
                  {activeHotspot.kannadaName}
                </span>
              </div>

              <h3 className="mt-6 font-editorial text-3xl text-[#141413] leading-tight">
                {activeHotspot.name}
              </h3>

              <p className="mt-4 text-sm leading-[1.85] text-[#4A4844] font-light">
                {activeHotspot.description}
              </p>

              <div className="mt-6 p-4 bg-[#F4F2ED] border border-[#E5E2DC]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#141413]">
                  {activeHotspot.hours}
                </p>
                <p className="mt-1 text-xs text-[#54524E] leading-relaxed">
                  {activeHotspot.motifNote}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#ECE9E3] grid grid-cols-4 gap-2">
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
                        : 'bg-[#F8F7F4] text-[#54524E] border-[#E5E2DC] hover:border-[#141413] hover:text-[#141413]'
                    }`}
                  >
                    <span className="block font-editorial text-sm">{spot.code}</span>
                    <span className="block text-[9px] uppercase tracking-[0.12em] mt-0.5 truncate">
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
