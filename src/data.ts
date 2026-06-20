// Import the high-fidelity generated 3D product asset images
import maroonCup from "./assets/images/maroon_coffee_cup_1781968511310.jpg";
import yellowCup from "./assets/images/yellow_coffee_cup_1781968529633.jpg";
import blackCup from "./assets/images/black_coffee_cup_1781968543829.jpg";
import orangeCup from "./assets/images/orange_coffee_cup_1781968558626.jpg";
import latteBadge from "./assets/images/latte_art_badge_1781968577693.jpg";
import beansBadge from "./assets/images/coffee_beans_badge_1781968593295.jpg";

import { StatItem, ProductCup, FeatureItem, MenuItem, LocationItem, TestimonialItem } from "./types";

export const IMAGES = {
  maroonCup,
  yellowCup,
  blackCup,
  orangeCup,
  latteBadge,
  beansBadge,
};

export const STATS: StatItem[] = [
  { id: "stat-1", value: "20+", label: "Branches Nationwide" },
  { id: "stat-2", value: "15K+", label: "Delighted Guests" },
  { id: "stat-3", value: "78+", label: "Signature Blends" },
];

export const PRODUCT_CUPS: ProductCup[] = [
  {
    id: "cup-maroon",
    colorName: "Velvet Maroon",
    brandName: "ESPRESSO LOUNGE",
    image: maroonCup,
    bgColor: "bg-[#4A1E1E]/5",
    accentColor: "#800020",
    textColor: "text-[#4A1E1E]",
  },
  {
    id: "cup-yellow",
    colorName: "Empire Amber",
    brandName: "GOLDEN BREW",
    image: yellowCup,
    bgColor: "bg-[#F5E6C4]/10",
    accentColor: "#CCA43B",
    textColor: "text-[#8A6D1C]",
  },
  {
    id: "cup-black",
    colorName: "Obsidian Onyx",
    brandName: "DARK ROAST",
    image: blackCup,
    bgColor: "bg-[#252525]/10",
    accentColor: "#111111",
    textColor: "text-slate-800",
  },
  {
    id: "cup-orange",
    colorName: "Sienna Sunset",
    brandName: "CITRUS BLEND",
    image: orangeCup,
    bgColor: "bg-[#F3E1D3]/20",
    accentColor: "#D35400",
    textColor: "text-[#D35400]",
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: "feat-1",
    title: "Freshly Roasted Beans",
    description: "Sourced through direct trade from standard microlots in Ethiopia, Colombia, and Sumatra, roasted fresh daily in small-batches.",
    iconName: "Flame",
  },
  {
    id: "feat-2",
    title: "100% Natural Ingredients",
    description: "Pure heirloom coffee beans, premium grass-fed organic milk, clean pure syrups, and house-ground botanical spices with zero additives.",
    iconName: "Leaf",
  },
  {
    id: "feat-3",
    title: "Masterful Fast Service",
    description: "Every cup is meticulously pulled by hand in under three minutes by our certified master baristas using customized pressure profiles.",
    iconName: "Zap",
  },
  {
    id: "feat-4",
    title: "Cozy Lounge Experience",
    description: "Immersive architectural retreats featuring vintage acoustic playback equipment, warm ambient spotlights, and soft premium leather seating.",
    iconName: "Coffee",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "menu-1",
    name: "Classic Single-Origin Espresso",
    category: "Espresso",
    price: "$4.50",
    image: "https://images.unsplash.com/photo-1510707577719-ee7c182ac733?q=80&w=600&auto=format&fit=crop",
    description: "Subtle notes of dark cherry, orange blossom, and brown sugar with a rich, silky crema.",
  },
  {
    id: "menu-2",
    name: "Golden Velvet Cappuccino",
    category: "Cappuccino",
    price: "$5.75",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop",
    description: "Double espresso topped with equal parts steamed milk and microfoam dusted with freshly ground spices.",
  },
  {
    id: "menu-3",
    name: "Sienna Maple Latte",
    category: "Latte",
    price: "$6.25",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop",
    description: "Rich espresso combined with smooth natural organic maple reduction and velvet microfoam.",
  },
  {
    id: "menu-4",
    name: "24-Hour Nitro Cold Brew",
    category: "Cold Brew",
    price: "$6.50",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop",
    description: "Slow steeped, nitrogen-infused cold brew resulting in a creamy stout-like head and natural sweet finish.",
  },
  {
    id: "menu-5",
    name: "Signature Pecan Croissant",
    category: "Pastries",
    price: "$5.00",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop",
    description: "House-baked French laminated pastry filled with custom pecan frangipane and drizzled with organic honey.",
  },
  {
    id: "menu-6",
    name: "Pistachio Almond Bun",
    category: "Pastries",
    price: "$5.50",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop",
    description: "Soft brioche rolled with cinnamon, roasted Sicilian pistachios, and fresh almond paste frosting.",
  },
];

export const LOCATIONS: LocationItem[] = [
  {
    id: "loc-1",
    name: "Downtown Flagship Lounge",
    address: "412 Premium Avenue, Suite C, Metropolis",
    phone: "+1 (555) 902-1200",
    hours: "07:00 AM - 11:00 PM Daily",
  },
  {
    id: "loc-2",
    name: "The Waterfront Sanctuary",
    address: "88 Cascade Quays, Waterfront District",
    phone: "+1 (555) 902-1244",
    hours: "06:00 AM - 10:00 PM Daily",
  },
  {
    id: "loc-3",
    name: "Midtown Roast & Record Room",
    address: "159 Vinyl Boulevard, Midtown North",
    phone: "+1 (555) 902-1288",
    hours: "08:00 AM - 12:00 AM Daily",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Alexander Mercer",
    role: "Aesthetic Enthusiast & Designer",
    rating: 5,
    quote: "The visual design of the lounge is surpassed only by the immaculate balance of their Single-Origin Espresso. It has become my ultimate daily creative workshop sanctuary.",
  },
  {
    id: "test-2",
    name: "Sophia Al-Meraikhi",
    role: "Specialty Sourcing Judge",
    rating: 5,
    quote: "Their Sienna Maple Latte utilizes genuine micro-lot extractions and farm-fresh organic syrup. No other coffee chain matches this level of exquisite attention to raw material.",
  },
  {
    id: "test-3",
    name: "David Vance",
    role: "Music & Literary Curator",
    rating: 5,
    quote: "A sensory masterstroke. Between the audiophile vinyl playback systems, the rich leather couches, and the nitrogen-infused cold brew, it is the most premium experience in the city.",
  },
];
