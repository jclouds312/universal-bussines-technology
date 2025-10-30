'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function WishlistPage() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-14rem)] flex-col items-center justify-center px-4 text-center md:px-6">
      <div className="max-w-md space-y-4">
        <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
          Página no Aplicable
        </h1>
        <p className="text-muted-foreground">
          Nuestros servicios son personalizados y no utilizan una lista de
          deseos. Contáctanos para discutir tus necesidades y obtener una
          cotización a medida.
        </p>
        <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
           <Button asChild>
            <Link href="/checkout">Contactar para Cotización</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">Volver al Inicio</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
