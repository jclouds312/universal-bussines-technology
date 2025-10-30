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
    name: 'Software de Diseño Gráfico',
    description: 'Soluciones profesionales para creativos, desde edición de imágenes hasta ilustración vectorial.',
    price: 350,
    category: 'Diseño Gráfico',
    image: findImage('servicio-1').url,
    imageHint: findImage('servicio-1').hint,
    rating: 4.9,
    reviews: 150,
    demoLink: "#"
  },
  {
    id: '2',
    name: 'Sistemas Web Personalizados',
    description: 'Desarrollamos aplicaciones web a medida para optimizar los procesos de tu empresa.',
    price: 1500,
    category: 'Desarrollo Web',
    image: findImage('servicio-2').url,
    imageHint: findImage('servicio-2').hint,
    rating: 5.0,
    reviews: 95,
    demoLink: "#"
  },
  {
    id: '3',
    name: 'Landing Pages de Alto Impacto',
    description: 'Páginas de aterrizaje diseñadas para captar la atención y maximizar la conversión.',
    price: 450,
    category: 'Web',
    image: findImage('servicio-3').url,
    imageHint: findImage('servicio-3').hint,
    rating: 4.8,
    reviews: 210,
    demoLink: "#"
  },
  {
    id: '4',
    name: 'Plataformas E-commerce',
    description: 'Tiendas en línea robustas y seguras para vender tus productos al mundo.',
    price: 2500,
    category: 'E-commerce',
    image: findImage('servicio-4').url,
    imageHint: findImage('servicio-4').hint,
    rating: 4.9,
    reviews: 120,
    demoLink: "#"
  },
  {
    id: '5',
    name: 'Integración IA y APIs',
    description: 'Conecta tu negocio con el poder de la inteligencia artificial a través de APIs personalizadas.',
    price: 1800,
    category: 'IA',
    image: findImage('servicio-5').url,
    imageHint: findImage('servicio-5').hint,
    rating: 5.0,
    reviews: 75,
    demoLink: "#"
  },
  {
    id: '6',
    name: 'Sistema de Reservas',
    description: 'Implementa un sistema de calendario para gestionar citas y reservas de forma eficiente.',
    price: 950,
    category: 'Software',
    image: findImage('servicio-6').url,
    imageHint: findImage('servicio-6').hint,
    rating: 4.7,
    reviews: 110,
    demoLink: "#"
  },
   {
    id: '7',
    name: 'Mantenimiento Web',
    description: 'Aseguramos que tu sitio web funcione sin problemas con actualizaciones, copias de seguridad y optimización continua.',
    price: 150,
    category: 'Servicios',
    image: findImage('servicio-7').url,
    imageHint: findImage('servicio-7').hint,
    rating: 4.9,
    reviews: 88,
    demoLink: "#"
  },
  {
    id: '8',
    name: 'Optimización SEO',
    description: 'Mejoramos la visibilidad de tu sitio en buscadores para atraer más tráfico orgánico de calidad.',
    price: 600,
    category: 'Marketing',
    image: findImage('servicio-8').url,
    imageHint: findImage('servicio-8').hint,
    rating: 4.8,
    reviews: 92,
    demoLink: "#"
  },
  {
    id: '9',
    name: 'Marketing Digital',
    description: 'Creamos estrategias integrales de marketing digital para aumentar tu alcance y conversiones.',
    price: 800,
    category: 'Marketing',
    image: findImage('servicio-9').url,
    imageHint: findImage('servicio-9').hint,
    rating: 4.9,
    reviews: 130,
    demoLink: "#"
  },
];
