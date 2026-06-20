import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { IMAGES } from "../data";

export default function DarkFeature() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax scrolling hooks for elements within this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Calculate parallax transformations
  const textY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const cupY = useTransform(scrollYProgress, [0, 1], [-20, 50]);
  const badge1Y = useTransform(scrollYProgress, [0, 1], [-60, 40]);
  const badge2Y = useTransform(scrollYProgress, [0, 1], [40, -80]);
  const badge1Rotate = useTransform(scrollYProgress, [0, 1], [-10, 20]);
  const badge2Rotate = useTransform(scrollYProgress, [0, 1], [15, -30]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] md:min-h-screen py-24 bg-[#1A1410] text-[#FDFBF7] overflow-hidden flex flex-col justify-center items-center select-none"
    >
      {/* 1. Cinematic Warm Spotlight Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E65100]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-[#800020]/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,81,0,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Grid Pattern overlay with low opacity */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(253,251,247,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(253,251,247,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full text-center relative z-20 flex flex-col justify-center items-center">
        
        {/* Floating Latte Art Badge (Coin 1) - Top Left */}
        <motion.div
          style={{ y: badge1Y, rotate: badge1Rotate }}
          className="absolute left-[5%] md:left-[15%] top-10 md:top-20 z-30 pointer-events-none"
        >
          <div className="w-16 h-16 md:w-28 md:h-28 rounded-full border-4 border-[#1A1410] shadow-[0_15px_30px_rgba(0,0,0,0.6)] overflow-hidden">
            <img
              src={IMAGES.latteBadge}
              alt="Latte badge thumbnail"
              className="w-full h-full object-cover scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-[9px] text-[#FDFBF7]/40 uppercase tracking-widest font-mono text-center mt-2 font-bold select-none">
            LATTE ARTISTRY
          </div>
        </motion.div>

        {/* Floating Coffee Beans Badge (Coin 2) - Bottom Right */}
        <motion.div
          style={{ y: badge2Y, rotate: badge2Rotate }}
          className="absolute right-[5%] md:right-[15%] bottom-10 md:bottom-20 z-30 pointer-events-none"
        >
          <div className="w-20 h-20 md:w-32 md:h-32 rounded-full border-4 border-[#1A1410] shadow-[0_20px_35px_rgba(0,0,0,0.7)] overflow-hidden">
            <img
              src={IMAGES.beansBadge}
              alt="Coffee beans heap"
              className="w-full h-full object-cover scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-[9px] text-[#FDFBF7]/40 uppercase tracking-widest font-mono text-center mt-2 font-bold select-none">
            100% SELECTED BEANS
          </div>
        </motion.div>

        {/* 2. Dramatic Multi-line Statement Text */}
        <motion.div style={{ y: textY }} className="relative w-full max-w-4xl text-center select-none py-10">
          
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.4em] uppercase text-[#E65100] block mb-6">
            OUR SACRED DISCIPLINE
          </span>

          <h2 className="font-display text-4xl sm:text-6xl md:text-8xl tracking-tight text-white leading-[0.95] uppercase">
            USE <span className="text-[#FDFBF7]/10 text-stroke">PREMIUM</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E65100] via-[#FFE2C2] to-[#E65100]">
              FRESH BEANS
            </span> <br />
            AND FRESHLY <br />
            <span className="text-[#E65100]">GROUND</span> SPICES
          </h2>
          
          {/* Decorative subtitle */}
          <p className="mt-8 text-xs sm:text-sm text-[#FDFBF7]/55 uppercase tracking-[0.25em] max-w-md mx-auto font-medium">
            NO ADDITIVES • DIRECT TRADE ORIGINS • INDIVIDUAL HEATING SPECIFICATIONS
          </p>
        </motion.div>

        {/* 3. Central Premium Coffee Cup Render floating over/through the text */}
        <motion.div
          style={{ y: cupY }}
          className="absolute z-10 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 pointer-events-none mix-blend-normal transform"
        >
          {/* Gentle float animation layer */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-full h-full drop-shadow-[0_30px_60px_rgba(230,95,43,0.3)] filter brightness-110 contrast-105"
          >
            <img
              src={IMAGES.blackCup}
              alt="Obsidian Onyx Coffee Cup"
              className="w-full h-full object-contain rotate-12 filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.4)]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
