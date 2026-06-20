import React, { useState } from "react";
import { motion } from "motion/react";
import { Instagram, MessageCircle, Twitter, Mail, Send, Compass, MapPin, Phone, Clock, Coffee, CheckCircle } from "lucide-react";

export default function ContactFooter() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    // Mimic API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", phone: "", message: "" });
      
      // Reset after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1200);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#1A1410] text-[#FDFBF7] relative overflow-hidden pt-24 pb-12 border-t border-[#FDFBF7]/5">
      {/* Back glow decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#E65100]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Segment: Form & Social Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 pb-16 border-b border-[#FDFBF7]/10">
          
          {/* Column A: Statement & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Logo / Badge */}
              <div className="flex items-center gap-3.5 mb-6">
                <div className="bg-[#E65100] text-white p-2.5 rounded-full shadow-md">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-display text-2xl tracking-wider uppercase leading-none">
                    COFFEE LOUNGE
                  </span>
                  <span className="block text-[10px] uppercase font-bold tracking-[0.25em] text-[#E65100] mt-0.5">
                    Premium Roasters
                  </span>
                </div>
              </div>

              <h3 className="font-display text-2xl uppercase tracking-tight mb-4 max-w-sm">
                FEEL ALIVE. SIP INDIVIDUALLY.
              </h3>
              
              <p className="text-sm font-medium tracking-wide text-[#FDFBF7]/65 leading-relaxed mb-6 max-w-md">
                Have questions or booking requests? Submit your credentials on the right, or drop into any of our record lounges to consult with our roasting specialists directly.
              </p>
            </div>

            {/* Social Links Panel */}
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#E65100] mb-4">
                FOLLOW THE LOUNGE
              </div>
              
              <div className="flex items-center gap-4">
                {[
                  { icon: <Instagram className="w-4.5 h-4.5" />, href: "https://instagram.com", label: "Instagram" },
                  { icon: <MessageCircle className="w-4.5 h-4.5" />, href: "https://whatsapp.com", label: "WhatsApp" },
                  { icon: <Twitter className="w-4.5 h-4.5" />, href: "https://twitter.com", label: "Twitter/X" },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-[#FDFBF7]/5 hover:bg-[#E65100] text-[#FDFBF7] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center border border-[#FDFBF7]/10"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column B: Contact Form */}
          <div className="lg:col-span-7 bg-white/5 border border-[#FDFBF7]/10 p-8 sm:p-10 rounded-3xl relative">
            <h4 className="font-display text-xl uppercase text-white tracking-wide mb-2">
              SEND AN INQUIRY OR MASS FEEDBACK
            </h4>
            <p className="text-xs text-[#FDFBF7]/60 uppercase tracking-widest font-semibold mb-6">
              Our specialists respond in under 24 hours
            </p>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-6 flex flex-col items-center text-center justify-center min-h-[250px]"
              >
                <CheckCircle className="w-12 h-12 text-emerald-400 mb-4 animate-bounce" />
                <h5 className="font-display text-lg uppercase text-white tracking-wide mb-2">
                  MESSAGE DISPATCHED SUCCESSFULLY!
                </h5>
                <p className="text-xs text-emerald-300 font-medium tracking-wide max-w-sm leading-relaxed">
                  Thank you for connecting with the Lounge. Our guest relations director will telephone or message you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-[#FDFBF7]/75 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Liam Vance"
                      className="w-full bg-[#1A1410] border border-[#FDFBF7]/15 focus:border-[#E65100] focus:ring-1 focus:ring-[#E65100] outline-none text-white px-4 py-3.5 rounded-xl text-sm transition-colors duration-200 placeholder:text-stone-600"
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-[#FDFBF7]/75 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +1 (555) 019-2834"
                      className="w-full bg-[#1A1410] border border-[#FDFBF7]/15 focus:border-[#E65100] focus:ring-1 focus:ring-[#E65100] outline-none text-white px-4 py-3.5 rounded-xl text-sm transition-colors duration-200 placeholder:text-stone-600"
                    />
                  </div>
                </div>

                {/* Message field */}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-[#FDFBF7]/75 mb-2">
                    Message / Special Occasion / Corporate seminar
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we assist you with our specialty coffee experience?"
                    className="w-full bg-[#1A1410] border border-[#FDFBF7]/15 focus:border-[#E65100] focus:ring-1 focus:ring-[#E65100] outline-none text-white px-4 py-3.5 rounded-xl text-sm transition-colors duration-200 resize-none placeholder:text-stone-600"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#E65100] hover:bg-[#cc4800] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-widest py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-300 hover:scale-[1.01]"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Send Inquiry <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Middle Segment: Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-b border-[#FDFBF7]/10 text-sm">
          {/* Main info card */}
          <div>
            <h5 className="font-display text-white uppercase tracking-wider mb-4">
              Lounge Inquiries
            </h5>
            <div className="space-y-3.5 text-[#FDFBF7]/70 font-medium tracking-wide">
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#E65100]" />
                <span>+1 (555) 902-1200</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#E65100]" />
                <span>concierge@coffeelounge.com</span>
              </p>
              <p className="flex items-center gap-3">
                <Compass className="w-4 h-4 text-[#E65100]" />
                <span>412 Premium Avenue, Metropolis</span>
              </p>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h5 className="font-display text-white uppercase tracking-wider mb-4">
              Weekly Hours
            </h5>
            <div className="space-y-2 text-[#FDFBF7]/75 font-medium tracking-wide">
              <p className="flex justify-between border-b border-[#FDFBF7]/5 pb-1.5">
                <span>Weekdays:</span>
                <span className="text-white">06:00 AM - 11:00 PM</span>
              </p>
              <p className="flex justify-between border-b border-[#FDFBF7]/5 pb-1.5">
                <span>Weekends:</span>
                <span className="text-white">07:00 AM - 12:00 AM</span>
              </p>
              <p className="flex justify-between">
                <span>Holidays:</span>
                <span className="text-amber-400">Open as Scheduled</span>
              </p>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div>
            <h5 className="font-display text-white uppercase tracking-wider mb-4">
              Quick Navigation
            </h5>
            <ul className="space-y-2 font-medium text-[#FDFBF7]/70 tracking-wide">
              {["home", "about", "menu", "locations"].map((locId) => (
                <li key={locId}>
                  <button
                    onClick={() => {
                      const el = document.getElementById(locId);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="hover:text-[#E65100] capitalize cursor-pointer transition-colors duration-200 text-left"
                  >
                    {locId === "about" ? "Why Choose Us" : locId}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quote / Signoff */}
          <div>
            <h5 className="font-display text-white uppercase tracking-wider mb-4">
              Craft Philosophy
            </h5>
            <p className="text-xs text-[#FDFBF7]/60 tracking-wider leading-relaxed italic">
              "Coffee is an art form, not a default utility commodity. It deserves precise temperature control, honest sourcing metrics, and appropriate acoustic companionship."
            </p>
          </div>
        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[#FDFBF7]/30 uppercase tracking-widest">
          <p>© {currentYear} COFFEE LOUNGE CO. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#privacypolicy" className="hover:text-white transition-colors duration-150">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors duration-150">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
