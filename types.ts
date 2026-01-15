
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  image: string;
  gallery: string[];
  description: string;
  releaseDate: string;
  category: string;
  sizes: string[];
  stock: number;
  trending: boolean;
  history: { date: string; price: number }[];
}

export interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
}

export type SortOption = 'price-low' | 'price-high' | 'newest' | 'trending';

export interface FilterState {
  brands: string[];
  categories: string[];
  priceRange: [number, number];
}
