export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // 0 for custom quote
  category: string;
  image: string;
  imageHint: string;
  rating: number;
  reviews: number;
}
