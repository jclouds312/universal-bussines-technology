import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/products';
import ProductCard from '@/components/products/ProductCard';
import Recommendations from '@/components/ai/Recommendations';
import { ArrowRight, Mail, Star, Users } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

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

      <section id="about-us" className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
              Sobre Nosotros
            </h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Somos un equipo apasionado por la tecnología, dedicado a crear soluciones innovadoras que impulsan el crecimiento de nuestros clientes.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3">
            <div className="grid gap-1 text-center">
                <Users className="h-10 w-10 mx-auto text-primary"/>
                <h3 className="text-lg font-bold">Equipo Experto</h3>
                <p className="text-sm text-muted-foreground">Profesionales con años de experiencia en desarrollo, diseño y marketing.</p>
            </div>
            <div className="grid gap-1 text-center">
                <Star className="h-10 w-10 mx-auto text-primary"/>
                <h3 className="text-lg font-bold">Enfoque en Calidad</h3>
                <p className="text-sm text-muted-foreground">Entregamos productos robustos, escalables y con los más altos estándares.</p>
            </div>
            <div className="grid gap-1 text-center">
                <Mail className="h-10 w-10 mx-auto text-primary"/>
                <h3 className="text-lg font-bold">Soporte Continuo</h3>
                <p className="text-sm text-muted-foreground">Ofrecemos acompañamiento y soporte técnico para garantizar tu éxito.</p>
            </div>
          </div>
        </div>
      </section>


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
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Lo que dicen nuestros clientes</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Estamos orgullosos de haber ayudado a grandes empresas a alcanzar sus metas.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 mt-12">
            <Card>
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
                <p className="text-sm">"El sistema web que desarrollaron para nosotros superó todas las expectativas. El equipo es profesional, rápido y muy competente."</p>
              </CardContent>
            </Card>
            <Card>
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
                <p className="text-sm">"La integración con IA que nos proporcionaron ha revolucionado nuestra forma de trabajar. ¡Totalmente recomendados!"</p>
              </CardContent>
            </Card>
            <Card>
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
                <p className="text-sm">"El diseño de nuestra landing page es espectacular. Hemos visto un aumento del 50% en conversiones desde que la lanzamos."</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Recommendations />

    </div>
  );
}
