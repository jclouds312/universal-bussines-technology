import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/products';
import ProductCard from '@/components/products/ProductCard';
import Recommendations from '@/components/ai/Recommendations';
import { ArrowRight, Mail } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="w-full pt-12 md:pt-24 lg:pt-32 border-b">
        <div className="container px-4 md:px-6 space-y-10 xl:space-y-16">
          <div className="grid max-w-[1300px] mx-auto gap-4 px-4 sm:px-6 md:px-10 md:grid-cols-2 md:gap-16">
            <div>
              <h1 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem] font-headline">
                Soluciones Tecnológicas para tu Negocio
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
                Ofrecemos software de diseño, sistemas web personalizados, eCommerce, y APIs con IA para potenciar tu empresa.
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

      <Recommendations />

      <section id="featured-products" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Nuestros Servicios</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Soluciones a medida para impulsar tu presencia digital y eficiencia operativa.
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 mt-12">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
