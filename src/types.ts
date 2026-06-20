export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface ProductCup {
  id: string;
  colorName: string;
  brandName: string;
  image: string;
  bgColor: string;
  accentColor: string;
  textColor: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
}

export interface LocationItem {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
}
