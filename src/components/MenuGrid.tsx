import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MENU_ITEMS } from "../data";

export default function MenuGrid() {
  const [activeTab, setActiveTab] = useState("All");

  const categories = ["All", "Espresso", "Cappuccino", "Latte", "Cold Brew", "Pastries"];

  const filteredItems = activeTab === "All"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category.toLowerCase() === activeTab.toLowerCase());

  return (
    <section id="menu" className="bg-[#FDFBF7] py-24 border-b border-[#1A1410]/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#E65100] block mb-2">
              Curated Brews
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase text-[#1A1410] tracking-tight">
              THE SIGNATURE MENU & HOUSE COFFEE
            </h2>
          </div>
          <p className="text-sm font-medium tracking-wide text-[#1A1410]/60 max-w-sm">
            Every extraction is pressure-tuned to yield maximum sweetness, paired with scratch-made house pastry essentials.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap items-center gap-3 mb-12 border-b border-[#1A1410]/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`relative px-5 py-2.5 rounded-full text-xs uppercase font-bold tracking-widest transition-all duration-300 cursor-pointer ${
                activeTab === cat
                  ? "text-white bg-[#1A1410] shadow-md"
                  : "text-[#1A1410]/60 hover:text-[#1A1410] hover:bg-[#1A1410]/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid Content */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="bg-white rounded-2xl border border-[#1A1410]/5 shadow-sm overflow-hidden group hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Image Card Frame with Zoom Effect */}
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <div className="absolute top-4 left-4 z-10 bg-[#1A1410] text-white px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
                    {item.category}
                  </div>
                  
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-95"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  
                  {/* Subtle dark overlay on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                </div>

                {/* Details Footer */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-display text-lg uppercase text-[#1A1410] tracking-wide group-hover:text-[#E65100] transition-colors duration-200">
                        {item.name}
                      </h3>
                      <span className="font-mono text-[#E65100] font-extrabold text-base whitespace-nowrap bg-[#E65100]/10 px-2.5 py-0.5 rounded-md">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-[#1A1410]/60 font-medium tracking-wide leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#1A1410]/5 flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A1410]/40">
                      Standard Serving Size
                    </span>
                    <button className="text-xs uppercase font-extrabold tracking-widest text-[#1A1410] hover:text-[#E65100] transition-colors flex items-center gap-1 cursor-pointer">
                      Order +
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
