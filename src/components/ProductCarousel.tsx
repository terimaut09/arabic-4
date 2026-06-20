import { motion } from "motion/react";
import { PRODUCT_CUPS } from "../data";

export default function ProductCarousel() {
  // Let's quadruple the array of cups to have plenty of items for continuous endless scroll
  const doubledCups = [...PRODUCT_CUPS, ...PRODUCT_CUPS, ...PRODUCT_CUPS, ...PRODUCT_CUPS];

  return (
    <section className="bg-[#FDFBF7] py-20 overflow-hidden border-b border-[#1A1410]/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] items-center font-bold tracking-[0.3em] uppercase text-[#E65100] block mb-2">
              Bespoke Vessels
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase text-[#1A1410] tracking-tight">
              COLLECTIBLE CANISTERS & CUPS
            </h2>
          </div>
          <p className="text-sm font-medium tracking-wide text-[#1A1410]/60 max-w-sm">
            Grab our signature seasonal double-wall travel mugs and vacuum flasks, designed to lock in flavor and stand out on your table.
          </p>
        </div>
      </div>

      {/* Marquee viewport container */}
      <div className="relative w-full overflow-hidden pay-4">
        {/* Gradients on sides to look highly polished & premium */}
        <div className="absolute top-0 left-0 w-20 md:w-40 h-full bg-gradient-to-r from-[#FDFBF7] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-20 md:w-40 h-full bg-gradient-to-l from-[#FDFBF7] to-transparent z-10 pointer-events-none" />

        {/* Endless scrolling row container (Continuous reverse left-to-right scrolling is supported by custom keyframe in CSS) */}
        <div className="flex w-max relative">
          <div className="flex animate-scroll hover:[animation-play-state:paused] gap-8 py-6">
            {doubledCups.map((cup, idx) => (
              <div
                key={`${cup.id}-${idx}`}
                className="w-64 sm:w-72 bg-white rounded-3xl p-6 shadow-md border border-[#1A1410]/5 flex flex-col items-center justify-between text-center transition-all duration-300 hover:shadow-xl hover:border-[#E65100]/10 hover:-translate-y-2 group cursor-pointer relative overflow-hidden"
              >
                {/* Minimalist Grid Underlayer */}
                <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#FDFBF7]/30 pointer-events-none opacity-50" />
                
                {/* Subtle spotlight glow behind the cup */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br from-[#E65100]/5 to-transparent rounded-full filter blur-xl pointer-events-none" />

                {/* Cup 3D Render Image Container */}
                <div className={`w-44 h-44 rounded-2xl ${cup.bgColor} flex items-center justify-center relative p-4 transition-transform duration-300 group-hover:scale-105`}>
                  <img
                    src={cup.image}
                    alt={`${cup.colorName} Cup`}
                    className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(26,20,16,0.12)] transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-6 filter contrast-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Cup Details */}
                <div className="mt-6 w-full relative z-10">
                  <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-[#E65100] block mb-1">
                    {cup.brandName}
                  </span>
                  <h3 className="font-display text-lg text-[#1A1410] uppercase tracking-wide">
                    {cup.colorName}
                  </h3>
                  <div className="text-[11px] font-medium tracking-wide text-[#1A1410]/50 mt-1">
                    Signature Limited Flask
                  </div>
                </div>

                {/* Accent Button Indicator */}
                <div className="mt-5 w-8 h-8 rounded-full bg-[#1A1410]/5 group-hover:bg-[#E65100] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                  <span className="text-xs font-bold font-mono">+</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
