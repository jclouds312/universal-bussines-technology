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
  demoLink: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  imageHint: string;
  category: 'Tienda Online' | 'Web Comercial' | 'App Móvil' | 'Dashboard';
}
