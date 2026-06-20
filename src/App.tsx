/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import ProductCarousel from "./components/ProductCarousel";
import DarkFeature from "./components/DarkFeature";
import FeaturesGrid from "./components/FeaturesGrid";
import MenuGrid from "./components/MenuGrid";
import Locations from "./components/Locations";
import Testimonials from "./components/Testimonials";
import ContactFooter from "./components/ContactFooter";
import BookModal from "./components/BookModal";

export default function App() {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  const openBookModal = () => setIsBookModalOpen(true);
  const closeBookModal = () => setIsBookModalOpen(false);

  return (
    <div className="min-h-screen bg-[#F8F6F2] font-sans antialiased text-[#2C2621] selection:bg-[#E65F2B] selection:text-white overflow-hidden">
      {/* 1. Sticky Navigation Bar */}
      <Navbar onOpenBookModal={openBookModal} />

      {/* 2. Hero Section */}
      <Hero onOpenBookModal={openBookModal} />

      {/* 3. Three-column Stats Bar */}
      <StatsBar />

      {/* 4. Horizontal Auto-sliding Carousel of 3D Cups */}
      <ProductCarousel />

      {/* 5. Dramatic dark highlight featured block */}
      <DarkFeature />

      {/* 6. Why Choose Us Features Grid */}
      <FeaturesGrid />

      {/* 7. Categorized Menu Preview Grid */}
      <MenuGrid />

      {/* 8. Branches and Locations listing band */}
      <Locations onOpenBookModal={openBookModal} />

      {/* 9. Guest Testimonials with Ratings */}
      <Testimonials />

      {/* 10. Contact form and Footer Directory */}
      <ContactFooter />

      {/* Modal: Reservation / Pre-order secure checkout flow */}
      <BookModal isOpen={isBookModalOpen} onClose={closeBookModal} />
    </div>
  );
}
