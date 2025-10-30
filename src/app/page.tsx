'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/products';
import ProductCard from '@/components/products/ProductCard';
import Recommendations from '@/components/ai/Recommendations';
import { ArrowRight, Mail, Star, Users, Briefcase, Code, Palette, Megaphone, Server } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { type PortfolioItem } from '@/lib/types';
import { useState } from 'react';
import {type Product} from '@/lib/types';
import { cn } from '@/lib/utils';


const categoryIcons: { [key: string]: React.ElementType } = {
  Software: Code,
  'Desarrollo Web': Server,
  Marketing: Megaphone,
  'Diseño Gráfico': Palette,
  'E-commerce': Code,
  'IA': Code,
  'Servicios': Code,
  'Web': Code,
};

const categoryColors: { [key: string]: string } = {
  Software: 'text-blue-500',
  'Desarrollo Web': 'text-green-500',
  Marketing: 'text-orange-500',
  'Diseño Gráfico': 'text-purple-500',
  'E-commerce': 'text-red-500',
  IA: 'text-sky-500',
  Servicios: 'text-amber-500',
  Web: 'text-indigo-500',
};

const categoryGradients: { [key: string]: string } = {
    'Diseño Gráfico': 'from-purple-500/20 to-pink-500/20',
    'Desarrollo Web': 'from-green-500/20 to-cyan-500/20',
    'Web': 'from-indigo-500/20 to-purple-500/20',
    'E-commerce': 'from-red-500/20 to-orange-500/20',
    'IA': 'from-sky-500/20 to-indigo-500/20',
    'Software': 'from-blue-500/20 to-cyan-500/20',
    'Servicios': 'from-amber-500/20 to-yellow-500/20',
    'Marketing': 'from-orange-500/20 to-rose-500/20',
  };

export default function Home() {
  const [showAllServices, setShowAllServices] = useState(false);
  const firestore = useFirestore();
  const portfolioQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'portfolio') : null),
    [firestore]
  );
  const { data: portfolio, isLoading } = useCollection<PortfolioItem>(portfolioQuery);

  const visibleProducts = showAllServices ? products : products.slice(0, 6);

  const categories = Array.from(new Set(products.map(p => p.category)));

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="w-full pt-12 md:pt-24 lg:pt-32 border-b">
        <div className="container px-4 md:px-6 space-y-10 xl:space-y-16">
          <div className="grid max-w-[1300px] mx-auto gap-4 px-4 sm:px-6 md:px-10 md:grid-cols-2 md:gap-16">
            <div>
              <h1 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem] font-headline">
                Soluciones Tecnológicas Innovadoras para tu Negocio
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
                En Universal Business Technology, transformamos tus ideas en realidad. Ofrecemos software de vanguardia, diseño gráfico de alto impacto, y sistemas web personalizados, incluyendo eCommerce y APIs con Inteligencia Artificial, para potenciar el crecimiento y la eficiencia de tu empresa.
              </p>
              <div className="space-x-4 mt-6">
                <Button asChild size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="#featured-products">
                    Explorar Servicios
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                 <Button asChild size="lg" variant="outline">
                  <a href="mailto:universalserviciostec@gmail.com?subject=Solicitud%20de%20Reserva%20o%20Consulta">
                    <Mail className="mr-2 h-5 w-5" />
                    Reservar Consulta
                  </a>
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src="https://picsum.photos/seed/hero-tech/600/400"
                data-ai-hint="business technology"
                alt="Hero"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="about-us" className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
        <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:px-10 md:gap-16 md:grid-cols-2">
                <div className="space-y-4">
                    <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Sobre Nosotros</div>
                    <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                        Apasionados por la Innovación y la Excelencia
                    </h2>
                    <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                        Somos un equipo de profesionales dedicados a crear soluciones tecnológicas que no solo cumplen, sino que superan las expectativas. Nuestra misión es ser el socio estratégico que impulse el crecimiento sostenible de nuestros clientes a través de la tecnología y el diseño de alta calidad.
                    </p>
                </div>
                <div className="flex flex-col items-start space-y-4">
                    <div className="grid gap-6">
                        <div className="flex items-start gap-4">
                            <Users className="h-10 w-10 mt-1 text-primary"/>
                            <div className="grid gap-1">
                                <h3 className="text-lg font-bold">Equipo Experto y Multidisciplinario</h3>
                                <p className="text-sm text-muted-foreground">Contamos con desarrolladores, diseñadores gráficos, expertos en marketing digital y especialistas en IA, todos unidos para ofrecerte un servicio integral y de primer nivel.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Star className="h-10 w-10 mt-1 text-primary"/>
                            <div className="grid gap-1">
                                <h3 className="text-lg font-bold">Compromiso con la Calidad</h3>
                                <p className="text-sm text-muted-foreground">Entregamos productos robustos, escalables y seguros, utilizando las últimas tecnologías y siguiendo los más altos estándares de la industria para garantizar resultados excepcionales.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Mail className="h-10 w-10 mt-1 text-primary"/>
                            <div className="grid gap-1">
                                <h3 className="text-lg font-bold">Soporte Continuo y Personalizado</h3>
                                <p className="text-sm text-muted-foreground">Tu éxito es nuestro éxito. Ofrecemos acompañamiento constante y soporte técnico post-lanzamiento para asegurar que tu solución tecnológica funcione siempre a la perfección.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <section id="categories" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Categorías</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Explora por Categoría</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Encuentra la solución perfecta para tu negocio navegando a través de nuestras categorías de servicios especializados.
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
            {categories.map((category) => {
               const Icon = categoryIcons[category] || Briefcase;
               const colorClass = categoryColors[category] || 'text-primary';
               const gradientClass = categoryGradients[category] || 'from-gray-500/20 to-gray-700/20';
              return (
              <Link key={category} href={`/category/${encodeURIComponent(category.toLowerCase().replace(/ /g, '-'))}`} passHref>
                <Card className={cn(
                    "flex flex-col items-center justify-center p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 neon-border-card h-full",
                    'bg-gradient-to-br',
                    gradientClass
                )}>
                    <Icon className={`h-12 w-12 ${colorClass} mb-4`} />
                    <CardTitle className="text-lg font-semibold">{category}</CardTitle>
                </Card>
              </Link>
            )})}
          </div>
        </div>
      </section>

      <section id="featured-products" className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Servicios</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Nuestras Soluciones a Medida</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Desde la concepción de una idea hasta su implementación y mantenimiento, ofrecemos un abanico de servicios diseñados para impulsar tu presencia digital y optimizar la eficiencia operativa de tu negocio.
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 mt-12">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {!showAllServices && products.length > 6 && (
            <div className="text-center mt-12">
              <Button onClick={() => setShowAllServices(true)}>
                Ver Más Servicios
              </Button>
            </div>
          )}
        </div>
      </section>

      <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                    <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Portafolio</div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Nuestro Trabajo Reciente</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Explora algunos de los proyectos que hemos entregado con éxito, demostrando nuestra capacidad para crear soluciones web y de software de alta calidad para una variedad de industrias.
                    </p>
                </div>
            </div>
            {isLoading && <p className="text-center mt-8">Loading portfolio...</p>}
            <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                {portfolio?.slice(0, 6).map((item) => (
                    <Card key={item.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 glassmorphism neon-border-card">
                        <Link href={item.url} target="_blank" rel="noopener noreferrer">
                            <CardHeader className="p-0">
                                <Image
                                    alt={item.title}
                                    className="aspect-video w-full object-cover"
                                    height={225}
                                    src={item.imageUrl}
                                    width={400}
                                    data-ai-hint={item.imageHint}
                                />
                            </CardHeader>
                            <CardContent className="p-4">
                                <CardTitle className="text-lg font-semibold leading-tight mb-1">{item.title}</CardTitle>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </CardContent>
                        </Link>
                    </Card>
                ))}
            </div>
            <div className="text-center mt-12">
                <Button asChild>
                    <Link href="/portfolio">
                        Ver Portafolio Completo <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </div>
      </section>

      <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Testimonios</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">La Voz de Nuestros Clientes</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                La satisfacción de nuestros clientes es nuestro mayor orgullo. Estamos felices de haber contribuido al éxito de grandes empresas y emprendedores a alcanzar sus metas tecnológicas.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 mt-12">
            <Card className="glassmorphism neon-border-card">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/client-1/40/40" data-ai-hint="person photo"/>
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Juan Diaz</p>
                    <p className="text-xs text-muted-foreground">CEO de TechCorp</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">"El sistema web a medida que Universal Business Technology desarrolló para nosotros no solo cumplió, sino que superó todas nuestras expectativas. El equipo demostró ser profesional, ágil y altamente competente en cada fase del proyecto."</p>
              </CardContent>
            </Card>
            <Card className="glassmorphism neon-border-card">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/client-2/40/40" data-ai-hint="woman photo"/>
                    <AvatarFallback>MG</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Maria Garcia</p>
                    <p className="text-xs text-muted-foreground">Directora de Innova Market</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">"La integración con la API de IA que nos proporcionaron ha sido un antes y un después, revolucionando nuestra forma de trabajar y analizar datos. Son un equipo innovador. ¡Totalmente recomendados!"</p>
              </CardContent>
            </Card>
            <Card className="glassmorphism neon-border-card">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/client-3/40/40" data-ai-hint="man photo"/>
                    <AvatarFallback>CE</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Carlos Espinosa</p>
                    <p className="text-xs text-muted-foreground">Fundador de Creativos Online</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">"El diseño de nuestra nueva landing page es simplemente espectacular. Hemos visto un increíble aumento del 50% en conversiones desde que la lanzamos. La atención al detalle fue impecable."</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Recommendations />

    </div>
  );
}

    