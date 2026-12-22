export type rating = {
  rate: number;
  count: number;
};

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: rating;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type Theme = 'light' | 'dark';
