import { motion } from "motion/react";
import { Flame, Leaf, Zap, Coffee } from "lucide-react";
import { FEATURES } from "../data";

export default function FeaturesGrid() {
  // Map string names to actual Lucide component icons
  const iconMap: { [key: string]: any } = {
    Flame: <Flame className="w-6 h-6 text-[#E65100]" />,
    Leaf: <Leaf className="w-6 h-6 text-[#E65100]" />,
    Zap: <Zap className="w-6 h-6 text-[#E65100]" />,
    Coffee: <Coffee className="w-6 h-6 text-[#E65100]" />,
  };

  return (
    <section id="about" className="bg-[#FDFBF7] py-24 border-b border-[#1A1410]/5 relative overflow-hidden">
      {/* Decorative vector shape background */}
      <div className="absolute top-0 left-10 w-96 h-96 bg-[#800020]/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#E65100] block mb-2"
          >
            Uncompromising Standards
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl uppercase text-[#1A1410] tracking-tight"
          >
            WHY OUR COFFEE LOUNGE OUTSHINES THE OTHERS
          </motion.h2>
          
          <div className="w-16 h-1 bg-[#E65100] mx-auto mt-6" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-8 border border-[#1A1410]/5 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-[#E65100]/10 group"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-[#E65100]/10 flex items-center justify-center mb-6 group-hover:bg-[#E65100] group-hover:text-white transition-colors duration-300">
                {/* Dynamically Swap Icon component */}
                <div className="group-hover:scale-110 transition-transform duration-300 group-hover:text-white">
                  {iconMap[feature.iconName] || <Coffee className="w-6 h-6 text-[#E65100]" />}
                </div>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl uppercase text-[#1A1410] tracking-wide mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm font-medium tracking-wide text-[#1A1410]/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
