import Image from "next/image";
import { notFound } from "next/navigation";
import { Star, Heart, ShoppingCart, CheckCircle, Shield, Mail } from "lucide-react";

import { products } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/products/ProductCard";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="grid gap-4">
            <Image
              alt={product.name}
              className="aspect-video w-full overflow-hidden rounded-xl border object-cover"
              height={600}
              src={product.image}
              width={800}
              data-ai-hint={product.imageHint}
            />
          </div>
          <div className="grid gap-4 md:gap-6">
            <div className="flex flex-col gap-2">
              <Badge variant="outline" className="w-fit">{product.category}</Badge>
              <h1 className="font-bold text-3xl lg:text-4xl font-headline">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-muted stroke-muted-foreground'}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">{product.reviews} reseñas</span>
              </div>
            </div>
            <p className="text-muted-foreground text-lg">{product.description}</p>
            <Separator />
            <div>
              <p className="text-4xl font-bold text-primary">Precio Personalizado</p>
              <p className="text-sm text-muted-foreground">Contacta para una cotización</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button asChild size="lg" className="flex-1 bg-accent hover:bg-accent/90">
                <a href={`mailto:universalserviciostec@gmail.com?subject=Solicitud%20de%20Cotización:%20${encodeURIComponent(product.name)}`}>
                  <Mail className="mr-2 h-5 w-5" />
                  Solicitar Cotización
                </a>
              </Button>
            </div>
            <div className="flex flex-col gap-2 text-sm">
                <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Desarrollo Ágil y Profesional</span>
                </div>
                <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span>Soporte y Garantía</span>
                </div>
            </div>
          </div>
        </div>
      </div>

       {relatedProducts.length > 0 && (
        <section className="py-12 md:py-16 lg:py-20 border-t">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl lg:text-3xl font-bold mb-8 text-center font-headline">Otros Servicios</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
              {relatedProducts.map(relatedProduct => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
