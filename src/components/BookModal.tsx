import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, Calendar, Users, Coffee, MapPin } from "lucide-react";
import { LOCATIONS } from "../data";

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookModal({ isOpen, onClose }: BookModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: LOCATIONS[0].name,
    date: "",
    time: "",
    guests: "2",
    notes: ""
  });
  const [isBooked, setIsBooked] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time) return;

    setIsBooking(true);
    setTimeout(() => {
      setIsBooking(false);
      setIsBooked(true);
    }, 1500);
  };

  const handleReset = () => {
    setIsBooked(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      location: LOCATIONS[0].name,
      date: "",
      time: "",
      guests: "2",
      notes: ""
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Shadow overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1A1410]/85 backdrop-blur-sm"
          />

          {/* Modal Card content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-[#FDFBF7] text-[#1A1410] w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl relative z-10 border border-[#1A1410]/10 flex flex-col max-h-[90vh]"
          >
            {/* Modal Header */}
            <div className="p-6 md:p-8 bg-[#1A1410] text-white flex items-center justify-between border-b border-[#1A1410]/15">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#E65100] text-white flex items-center justify-center">
                  <Coffee className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-lg uppercase tracking-wider leading-none">
                    PREMIUM RESERVATIONS
                  </h3>
                  <span className="text-[9px] uppercase font-bold tracking-[0.25em] text-[#E65100] block mt-1">
                    Book Table or Order Ahead
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-[#FDFBF7]/60 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="p-6 md:p-8 overflow-y-auto flex-grow">
              {isBooked ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 px-4 flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                  </div>
                  
                  <h4 className="font-display text-2xl uppercase tracking-tight text-[#1A1410] mb-2">
                    RESERVATION SECURED
                  </h4>
                  <p className="text-sm font-semibold text-[#E65100] uppercase tracking-wide mb-6">
                    {formData.location} • {formData.date} at {formData.time}
                  </p>
                  
                  <p className="text-sm text-[#1A1410]/65 max-w-sm font-semibold tracking-wide leading-relaxed mb-8">
                    Your digital verification has been dispatched to {formData.email || "your phone pointer"}. Present this confirmation slip to your host barista upon arrival.
                  </p>

                  <button
                    onClick={handleReset}
                    className="bg-[#1A1410] text-white hover:bg-[#E65100] px-8 py-3.5 rounded-full text-xs uppercase font-extrabold tracking-widest shadow-md transition-all duration-300"
                  >
                    Done / Return
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Name field */}
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#1A1410]/75 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Liam Vance"
                      className="w-full bg-white border border-[#1A1410]/15 focus:border-[#E65100] focus:ring-1 focus:ring-[#E65100] outline-none text-[#1A1410] px-4 py-3 rounded-xl text-sm transition-colors"
                    />
                  </div>

                  {/* Phone & Email (Side by Side) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#1A1410]/75 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 019-2834"
                        className="w-full bg-white border border-[#1A1410]/15 focus:border-[#E65100] outline-none text-[#1A1410] px-4 py-3 rounded-xl text-sm transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#1A1410]/75 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. liam@example.com"
                        className="w-full bg-white border border-[#1A1410]/15 focus:border-[#E65100] outline-none text-[#1A1410] px-4 py-3 rounded-xl text-sm transition-colors"
                      />
                    </div>
                  </div>

                  {/* Location Selector */}
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#1A1410]/75 mb-2">
                      Select Lounge Location
                    </label>
                    <div className="relative">
                      <select
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full bg-white border border-[#1A1410]/15 focus:border-[#E65100] outline-none text-[#1A1410] px-4 py-3 rounded-xl text-sm appearance-none transition-colors"
                      >
                        {LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.name}>
                            {loc.name}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone-500">
                        <MapPin className="w-4 h-4 text-[#E65100]" />
                      </div>
                    </div>
                  </div>

                  {/* Date, Time, and Guest selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#1A1410]/75 mb-2">
                        Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full bg-white border border-[#1A1410]/15 focus:border-[#E65100] outline-none text-[#1A1410] px-4 py-3 rounded-xl text-xs transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#1A1410]/75 mb-2">
                        Time Slot
                      </label>
                      <input
                        type="time"
                        required
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full bg-white border border-[#1A1410]/15 focus:border-[#E65100] outline-none text-[#1A1410] px-4 py-3 rounded-xl text-xs transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#1A1410]/75 mb-2">
                        Guests count
                      </label>
                      <div className="relative">
                        <select
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                          className="w-full bg-white border border-[#1A1410]/15 focus:border-[#E65100] outline-none text-[#1A1410] px-4 py-3 rounded-xl text-sm appearance-none transition-colors"
                        >
                          {["1", "2", "3", "4", "5", "6", "8+ / SEMINAR"].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === "1" ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone-500">
                          <Users className="w-4 h-4 text-[#E65100]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Special notes */}
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#1A1410]/75 mb-2">
                      Special Requests / Dietaries / Pre-orders
                    </label>
                    <textarea
                      rows={2}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="e.g. Soy milk requests, wheelchair accessibility, or corporate seating layout..."
                      className="w-full bg-white border border-[#1A1410]/15 focus:border-[#E65100] outline-none text-[#1A1410] p-4 rounded-xl text-sm resize-none transition-colors"
                    />
                  </div>

                  {/* Submission and notes */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isBooking}
                      className="w-full bg-[#E65100] hover:bg-[#cc4800] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-widest py-4.5 rounded-xl flex items-center justify-center gap-2.5 shadow-md hover:scale-[1.01] transition-all cursor-pointer"
                    >
                      {isBooking ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          Complete Secure Reservation
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-center text-[#1A1410]/50 mt-3 italic font-medium">
                      Table holds occur for up to 20 minutes past the target slot. Cancel anytime at no charge.
                    </p>
                  </div>

                </form>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
