import { useState, useEffect } from "react";
import { Coffee, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenBookModal: () => void;
}

export default function Navbar({ onOpenBookModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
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
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#FDFBF7]/90 backdrop-blur-md shadow-sm border-b border-[#1A1410]/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleScrollTo("home")}
          className="flex items-center gap-3 cursor-pointer group"
          id="nav-logo"
        >
          <div className="bg-[#1A1410] text-[#FDFBF7] p-2.5 rounded-full group-hover:bg-[#E65100] transition-colors duration-300 shadow-md">
            <Coffee className="w-5 h-5" />
          </div>
          <div className="text-left">
            <span className="block font-display text-xl tracking-wider text-[#1A1410] leading-none">
              COFFEE
            </span>
            <span className="block text-[10px] uppercase font-bold tracking-[0.25em] text-[#E65100] mt-0.5">
              Lounge
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-10">
          {[
            { label: "Home", id: "home" },
            { label: "Why Choose Us", id: "about" },
            { label: "Menu", id: "menu" },
            { label: "Locations", id: "locations" },
          ].map((link) => (
            <button
              key={link.id}
              onClick={() => handleScrollTo(link.id)}
              className="text-sm uppercase font-semibold tracking-widest text-[#1A1410]/70 hover:text-[#E65100] transition-colors duration-200 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => handleScrollTo("contact")}
            className="text-xs uppercase font-bold tracking-widest text-[#1A1410]/90 hover:text-[#E65100] transition-all duration-200"
          >
            Contact
          </button>
          <button
            onClick={onOpenBookModal}
            className="bg-[#1A1410] text-[#FDFBF7] hover:bg-[#E65100] px-6 py-3 rounded-full text-xs uppercase font-bold tracking-widest transition-all duration-300 hover:scale-105 shadow-md active:scale-95"
          >
            Order Now
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-[#1A1410]"
          id="mobile-menu-toggle"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-[72px] left-0 w-full bg-[#FDFBF7] border-b border-[#1A1410]/5 shadow-xl transition-all duration-300 md:hidden overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-5 p-6 border-t border-[#1A1410]/5">
          {[
            { label: "Home", id: "home" },
            { label: "Why Choose Us", id: "about" },
            { label: "Menu", id: "menu" },
            { label: "Locations", id: "locations" },
            { label: "Contact Us", id: "contact" },
          ].map((link) => (
            <button
              key={link.id}
              onClick={() => handleScrollTo(link.id)}
              className="text-left text-sm uppercase font-semibold tracking-widest text-[#1A1410]/80 hover:text-[#E65100] transition-colors duration-200 pb-2 border-b border-[#1A1410]/5"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenBookModal();
            }}
            className="bg-[#E65100] text-white py-3 rounded-full text-center text-xs uppercase font-bold tracking-widest transition-transform duration-200 hover:opacity-90 active:scale-95 shadow-md"
          >
            Reserve Table / Order Now
          </button>
        </div>
      </div>
    </nav>
  );
}
