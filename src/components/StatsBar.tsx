import { motion } from "motion/react";
import { STATS } from "../data";

export default function StatsBar() {
  return (
    <section className="bg-[#FDFBF7] py-8 sm:py-12 border-b border-[#1A1410]/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-end">
        {/* Top-right aligned styled stats bar */}
        <div className="w-full lg:w-3/5 grid grid-cols-3 gap-6 sm:gap-12 text-right">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group"
            >
              <div 
                className="font-display text-3xl sm:text-4xl md:text-5xl text-[#E65100] tracking-tight transition-transform duration-300 group-hover:scale-105 origin-right"
                id={`stat-${stat.id}-val`}
              >
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-[#1A1410]/60 font-medium uppercase mt-2 tracking-widest leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
