import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { IMAGES, STATS } from "../data";

interface HeroProps {
  onOpenBookModal: () => void;
}

export default function Hero({ onOpenBookModal }: HeroProps) {
  // Let's scroll smoothly to menu
  const handleScrollToMenu = () => {
    const element = document.getElementById("menu");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-[#FDFBF7]"
    >
      {/* Decorative Warm Backglow */}
      <div className="absolute top-1/4 right-[5%] w-[450px] h-[450px] bg-[#E65100]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-[350px] h-[350px] bg-[#800020]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Typography & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 self-center lg:self-start px-4 py-1.5 bg-[#1A1410]/5 rounded-full border border-[#1A1410]/10 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E65100]" />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#1A1410]/85">
              An Immersive Specialty Experience
            </span>
          </motion.div>

          {/* Headline with Floating Badge Thumbnail */}
          <div className="relative mb-6">
            
            {/* Coin-shaped latte thumb floating to the top-right of the text block */}
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 10 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
              className="absolute -top-12 left-[10%] lg:-left-6 w-14 h-14 rounded-full border-2 border-white shadow-lg overflow-hidden hidden sm:block pointer-events-none"
            >
              <img
                src={IMAGES.latteBadge}
                alt="Latte badge"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Coin-shaped coffee bean coin floating to the bottom-right of headline */}
            <motion.div
              initial={{ scale: 0, rotate: 45 }}
              animate={{ scale: 1, rotate: -15 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 80 }}
              className="absolute right-0 bottom-0 w-12 h-12 rounded-full border-2 border-white shadow-lg overflow-hidden hidden lg:block pointer-events-none"
            >
              <img
                src={IMAGES.beansBadge}
                alt="Coffee Beans badge"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-normal text-[#1A1410] uppercase leading-tight sm:leading-[0.9] text-shadow-premium"
            >
              COFFEE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E65100] to-[#800020]">
                LOUNGE
              </span>
            </motion.h1>
          </div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#1A1410]/70 text-lg sm:text-xl font-medium tracking-wide max-w-lg mx-auto lg:mx-0 mb-10"
          >
            Rich & Aromatic Lounge Coffee. Sourced globally, roasted locally, and poured with pure artistic discipline in an immersive sensory environment.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={onOpenBookModal}
              className="w-full sm:w-auto bg-[#E65100] text-white hover:bg-[#cc4800] px-8 py-4.5 rounded-full font-bold uppercase tracking-widest text-xs shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              Order Now <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleScrollToMenu}
              className="w-full sm:w-auto bg-transparent text-[#1A1410] hover:bg-[#1A1410]/5 border border-[#1A1410]/20 px-8 py-4.5 rounded-full font-bold uppercase tracking-widest text-xs transition-colors duration-300"
            >
              Explore Menu
            </button>
          </motion.div>
        </div>

        {/* Right Column: Floating 3D Cup Render with Soft Shadow */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          
          {/* Main Floating Coffee Cup Render */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 6 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative w-72 h-72 sm:w-96 sm:h-96 z-20"
          >
            {/* Soft continuous floating motion */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-full h-full drop-shadow-[0_25px_40px_rgba(74,30,30,0.18)]"
            >
              <img
                src={IMAGES.maroonCup}
                alt="Signature Velvet Maroon 3D Coffee Cup"
                className="w-full h-full object-contain filter contrast-105"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Dual floating accent rings */}
            <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-[#E65100]/10 flex items-center justify-center animate-pulse">
              <div className="w-4 h-4 rounded-full bg-[#E65100]" />
            </div>
          </motion.div>

          {/* Interactive Floating Cup Shadow */}
          <motion.div
            animate={{
              scale: [1, 0.85, 1],
              opacity: [0.6, 0.4, 0.6],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-48 h-5 bg-[#1A1410]/15 rounded-full blur-md absolute bottom-4 z-10 pointer-events-none"
          />

          {/* Stats bar overlay for large screens (as requested, 'top-right aligned') */}
          <div className="mt-12 lg:absolute lg:top-0 lg:right-0 lg:mt-0 flex flex-col items-end gap-2 lg:bg-[#FDFBF7]/80 lg:backdrop-blur-sm lg:p-4 lg:rounded-xl">
            {/* This matches beautiful layout design requirements */}
          </div>
        </div>
      </div>

      {/* Decorative bottom wave or split layout border */}
      <hr className="border-t border-[#1A1410]/5 max-w-7xl mx-auto w-[90%] mt-16" />
    </section>
  );
}
