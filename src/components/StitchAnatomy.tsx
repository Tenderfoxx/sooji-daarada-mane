import { useState } from 'react';
import { CRAFT_HOTSPOTS } from '../data/editorial';
import { SafeImage } from './SafeImage';

// Dramatic Obsidian Dark Spotlight Chapter — High Color Contrast & 100% Real Close-Up Photography
export function StitchAnatomy() {
  const [activeId, setActiveId] = useState(CRAFT_HOTSPOTS[0].id);
  const activeHotspot = CRAFT_HOTSPOTS.find((h) => h.id === activeId) ?? CRAFT_HOTSPOTS[0];

  return (
    <section id="craft" className="py-24 sm:py-32 bg-[#141413] text-[#F8F7F4]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <h2 className="font-editorial text-3xl sm:text-5xl text-[#F8F7F4] leading-tight">
            Anatomy of a Sandur Saree
          </h2>
          <p className="max-w-md text-xs sm:text-sm text-[#B8B4AC] leading-relaxed font-light">
            Select any numbered marker on this real Sandur Lambani pallu close-up to examine the
            four traditional techniques stitched by hand.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left 7 Cols — 100% Real High-Contrast Close-Up Pallu Detail (Zero AI) */}
          <div className="lg:col-span-7 relative bg-[#0B0B0A] min-h-[380px] sm:min-h-[480px] lg:min-h-[550px] overflow-hidden border border-white/10">
            <SafeImage
              src="https://soojidaara.in/cdn/shop/files/IMG_4553.jpg?v=1797074588"
              fallbackSrc="https://soojidaara.in/cdn/shop/files/IMG_4212.jpg?v=1796816902"
              alt="Real close-up macro of Sandur Lambani hand embroidery on black cotton saree with red silk border"
              objectPosition="center center"
              className="absolute inset-0 w-full h-full object-cover contrast-[1.1] saturate-[1.12]"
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
                    className={`absolute inset-0 rounded-full bg-[#F8F7F4] ${
                      isActive ? 'animate-stitch-pulse' : 'opacity-0'
                    }`}
                  />
                  <span
                    className={`relative flex items-center justify-center w-9 h-9 font-editorial text-xs border transition-all duration-200 ${
                      isActive
                        ? 'bg-[#F8F7F4] text-[#141413] border-white scale-110 shadow-lg'
                        : 'bg-[#141413]/88 text-[#F8F7F4] border-white/70 hover:bg-[#F8F7F4] hover:text-[#141413]'
                    }`}
                  >
                    {spot.code}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 5 Cols — Uniform Dark Matte Specification Card (Zero side stripe lines) */}
          <div className="lg:col-span-5 bg-[#1B1A19] border border-white/10 p-8 sm:p-10 flex flex-col justify-between">
            <div key={activeHotspot.id} className="animate-modal-reveal">
              <div className="flex items-baseline justify-between pb-5 border-b border-white/10">
                <span className="font-editorial text-sm tracking-[0.18em] text-[#C8C4BC]">
                  {activeHotspot.code} / IV
                </span>
                <span className="font-kannada text-xs text-[#A8A49C]">
                  {activeHotspot.kannadaName}
                </span>
              </div>

              <h3 className="mt-7 font-editorial text-3xl sm:text-4xl text-[#F8F7F4] leading-tight">
                {activeHotspot.name}
              </h3>

              <p className="mt-5 text-sm leading-[1.9] text-[#CECAC2] font-light">
                {activeHotspot.description}
              </p>

              <div className="mt-7 p-5 bg-white/[0.04] border border-white/10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F8F7F4]">
                  {activeHotspot.hours}
                </p>
                <p className="mt-1.5 text-xs text-[#B8B4AC] leading-relaxed">
                  {activeHotspot.motifNote}
                </p>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-4 gap-2">
              {CRAFT_HOTSPOTS.map((spot) => {
                const active = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`tactile-btn py-2.5 px-2 border text-center cursor-pointer ${
                      active
                        ? 'bg-[#F8F7F4] text-[#141413] border-[#F8F7F4]'
                        : 'bg-transparent text-[#B8B4AC] border-white/15 hover:border-white/50 hover:text-white'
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
