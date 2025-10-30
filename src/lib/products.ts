import { type Product } from '@/lib/types';
import placeholderData from '@/lib/placeholder-images.json';

const images = placeholderData.placeholderImages;

const findImage = (id: string) => {
  const image = images.find(img => img.id === id);
  if (!image) {
    return { url: 'https://picsum.photos/seed/default/600/400', hint: 'default image' };
  }
  return { url: image.imageUrl, hint: image.imageHint };
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Creative Suite Pro',
    description: 'A complete package for designers, including photo editing, vector graphics, and layout software.',
    price: 299.99,
    category: 'Design',
    image: findImage('prod-1').url,
    imageHint: findImage('prod-1').hint,
    rating: 4.8,
    reviews: 1250,
  },
  {
    id: '2',
    name: 'TaskMaster',
    description: 'A powerful project management tool to keep your team organized and on track.',
    price: 49.99,
    category: 'Productivity',
    image: findImage('prod-2').url,
    imageHint: findImage('prod-2').hint,
    rating: 4.6,
    reviews: 890,
  },
  {
    id: '3',
    name: 'Code-X Editor',
    description: 'An advanced code editor with AI-powered suggestions and a seamless Git integration.',
    price: 89.99,
    category: 'Development',
    image: findImage('prod-3').url,
    imageHint: findImage('prod-3').hint,
    rating: 4.9,
    reviews: 2300,
  },
  {
    id: '4',
    name: 'SecureNet VPN',
    description: 'Browse the web securely and privately with our top-rated VPN service.',
    price: 9.99,
    category: 'Security',
    image: findImage('prod-4').url,
    imageHint: findImage('prod-4').hint,
    rating: 4.7,
    reviews: 5400,
  },
  {
    id: '5',
    name: 'PixelPerfect Stock Photos',
    description: 'Subscription to a vast library of high-quality, royalty-free stock photos.',
    price: 29.99,
    category: 'Assets',
    image: findImage('prod-5').url,
    imageHint: findImage('prod-5').hint,
    rating: 4.5,
    reviews: 650,
  },
  {
    id: '6',
    name: 'The Digital Marketer',
    description: 'An essential e-book guide to mastering digital marketing in the modern age.',
    price: 19.99,
    category: 'E-Books',
    image: findImage('prod-6').url,
    imageHint: findImage('prod-6').hint,
    rating: 4.8,
    reviews: 320,
  },
  {
    id: '7',
    name: 'CineMagic Video Editor',
    description: 'Professional-grade video editing software with intuitive controls and powerful features.',
    price: 149.99,
    category: 'Video',
    image: findImage('prod-7').url,
    imageHint: findImage('prod-7').hint,
    rating: 4.7,
    reviews: 980,
  },
  {
    id: '8',
    name: '3D Architect',
    description: 'Create stunning 3D models and architectural visualizations with ease.',
    price: 399.99,
    category: '3D Modeling',
    image: findImage('prod-8').url,
    imageHint: findImage('prod-8').hint,
    rating: 4.6,
    reviews: 450,
  },
];
