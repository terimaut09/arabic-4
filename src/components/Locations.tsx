import { motion } from "motion/react";
import { MapPin, Phone, Clock, Calendar } from "lucide-react";
import { LOCATIONS } from "../data";

interface LocationsProps {
  onOpenBookModal: () => void;
}

export default function Locations({ onOpenBookModal }: LocationsProps) {
  return (
    <section id="locations" className="bg-[#FDFBF7] py-24 border-b border-[#1A1410]/5 relative overflow-hidden">
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[#E65100]/3 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block split layouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#E65100] block mb-2">
              Our Sanctuaries
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase text-[#1A1410] tracking-tight">
              FIND A PREMIUM LOUNGE NEAR YOU
            </h2>
            <div className="w-16 h-1 bg-[#E65100] mt-6" />
          </div>
          
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm font-medium tracking-wide text-[#1A1410]/60 mb-6">
              Step inside any of our architectural sanctuaries to escape the rush, spin record stacks, and relish pure crafted coffee.
            </p>
          </div>
        </div>

        {/* Locations Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {LOCATIONS.map((loc, idx) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl border border-[#1A1410]/5 p-8 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Branch name */}
                <h3 className="font-display text-xl uppercase text-[#1A1410] tracking-wide mb-6 group-hover:text-[#E65100] transition-colors duration-200">
                  {loc.name}
                </h3>

                {/* Info Points */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5 text-sm">
                    <MapPin className="w-4.5 h-4.5 text-[#E65100] shrink-0 mt-0.5" />
                    <span className="text-[#1A1410]/75 font-medium tracking-wide">{loc.address}</span>
                  </div>
                  
                  <div className="flex items-center gap-3.5 text-sm">
                    <Phone className="w-4.5 h-4.5 text-[#E65100] shrink-0" />
                    <span className="text-[#1A1410]/75 font-medium tracking-wide">{loc.phone}</span>
                  </div>
                  
                  <div className="flex items-center gap-3.5 text-sm">
                    <Clock className="w-4.5 h-4.5 text-[#E65100] shrink-0" />
                    <span className="text-[#1A1410]/75 font-medium tracking-wide">{loc.hours}</span>
                  </div>
                </div>
              </div>

              {/* Individual Table Reservation shortcut button */}
              <div className="mt-8 pt-6 border-t border-[#1A1410]/5">
                <button
                  onClick={onOpenBookModal}
                  className="w-full bg-[#1A1410]/5 hover:bg-[#1A1410] text-[#1A1410] hover:text-white py-3 rounded-xl text-xs uppercase font-bold tracking-widest transition-all duration-300 cursor-pointer"
                >
                  Reserve Table Here
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Big Interactive Lounge Master Call-Out Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#1A1410] rounded-3xl p-8 md:p-12 text-[#FDFBF7] relative overflow-hidden group shadow-lg"
        >
          {/* Subtle Warm Backdrop light */}
          <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-[350px] h-[350px] bg-[#E65100]/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#E65100] block mb-2">
                Elevated Gatherings
              </span>
              <h3 className="font-display text-2xl sm:text-3xl md:text-4xl uppercase text-white tracking-tight mb-4">
                HOSTING A CORPORATE BRIEFING OR PRIVATE STUDY?
              </h3>
              <p className="text-sm font-medium tracking-wide text-[#FDFBF7]/75 max-w-2xl">
                Our bespoke record rooms, high-fidelity acoustic setups, and coffee-tasting bars are available for custom bookings, corporate seminars, and curated sensory gatherings.
              </p>
            </div>
            
            <div className="lg:col-span-4 lg:text-right">
              <button
                onClick={onOpenBookModal}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E65100] hover:bg-[#cc4800] text-white px-8 py-4.5 rounded-full font-bold uppercase tracking-widest text-xs transition-all duration-300 shadow-md hover:scale-105"
              >
                <Calendar className="w-4.5 h-4.5" /> Book Lounge Venue
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
