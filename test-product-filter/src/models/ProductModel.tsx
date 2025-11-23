export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    originalPrice?: number;
    description: string;
    image?: string;
    discount?: number;
    rating?: number;
    reviewCount?: number;
  }