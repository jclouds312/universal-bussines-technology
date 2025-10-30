import { products } from '@/lib/products';
import ProductCard from '@/components/products/ProductCard';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const categoryName = decodeURIComponent(params.slug.replace(/-/g, ' '));
  
  const categoryProducts = products.filter(
    (p) => p.category.toLowerCase() === categoryName.toLowerCase()
  );

  if (categoryProducts.length === 0) {
    notFound();
  }

  const capitalizedCategoryName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

  return (
    <div className="bg-background">
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                Servicios de {capitalizedCategoryName}
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Explora nuestras soluciones especializadas en {capitalizedCategoryName}. Cada servicio está diseñado para ofrecer resultados excepcionales y valor a tu negocio.
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-16">
            <Button asChild variant="outline">
              <Link href="/#categories">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a Categorías
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
