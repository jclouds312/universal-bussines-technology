'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { type PortfolioItem } from '@/lib/types';

export default function PortfolioPage() {
  const firestore = useFirestore();
  const portfolioQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'portfolio') : null),
    [firestore]
  );
  const { data: portfolio, isLoading } = useCollection<PortfolioItem>(portfolioQuery);

  return (
    <div className="bg-background">
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                Nuestro Portafolio de Proyectos
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Aquí puedes ver una selección de los trabajos que hemos realizado. Cada proyecto es un testimonio de nuestra dedicación a la calidad y la innovación.
              </p>
            </div>
          </div>
          {isLoading && <p className="text-center mt-8">Loading portfolio...</p>}
          <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {portfolio?.map((item) => (
              <Card key={item.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col glassmorphism neon-border-card">
                <Link href={item.url} target="_blank" rel="noopener noreferrer" className="flex flex-col flex-grow">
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
                  <CardContent className="p-4 flex-grow flex flex-col">
                    <CardTitle className="text-lg font-semibold leading-tight mb-2">{item.title}</CardTitle>
                    <p className="text-sm text-muted-foreground flex-grow">{item.description}</p>
                    <div className="mt-4">
                        <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-primary-foreground bg-primary">
                            {item.category}
                        </span>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
           <div className="text-center mt-16">
                <Button asChild variant="outline">
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Volver al Inicio
                    </Link>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}
