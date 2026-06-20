import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section className="bg-[#FDFBF7] py-24 border-b border-[#1A1410]/5 relative overflow-hidden">
      {/* Decorative backdrop spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#800020]/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#E65100] block mb-2">
            Raving Critiques
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase text-[#1A1410] tracking-tight">
            WORD FROM OUR REGULAR GUESTS
          </h2>
          <div className="w-16 h-1 bg-[#E65100] mx-auto mt-6" />
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-[#1A1410]/5 shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col justify-between"
            >
              <div>
                {/* Quote Icon overlay */}
                <div className="absolute top-6 right-6 text-[#E65100]/10">
                  <Quote className="w-10 h-10 fill-current" />
                </div>

                {/* Stars Indicator */}
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: test.rating }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="w-4 h-4 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-sm font-medium tracking-wide text-[#1A1410]/80 leading-relaxed italic mb-8 relative z-10">
                  "{test.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 border-t border-[#1A1410]/5 flex items-center gap-4">
                {/* Small stylized avatar initials icon */}
                <div className="w-10 h-10 rounded-full bg-[#1A1410] text-[#FDFBF7] font-display text-sm flex items-center justify-center font-bold">
                  {test.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-display text-xs uppercase text-[#1A1410] tracking-wider">
                    {test.name}
                  </h4>
                  <span className="text-[10px] text-[#1A1410]/50 font-medium tracking-widest block uppercase mt-0.5">
                    {test.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
