import Image from "next/image";
import Link from "next/link";
import { Star, Mail } from "lucide-react";
import { type Product } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="w-full overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1 glassmorphism neon-border-card">
      <CardHeader className="p-0 relative">
        <Link href={`/products/${product.id}`}>
          <Image
            alt={product.name}
            className="aspect-video w-full object-cover"
            height="225"
            src={product.image}
            width="400"
            data-ai-hint={product.imageHint}
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Badge variant="outline" className="mb-2">{product.category}</Badge>
        <CardTitle className="text-lg font-semibold leading-tight mb-1">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-0.5">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{product.rating}</span>
          </div>
          <span>({product.reviews} reseñas)</span>
        </div>
        <p className="text-sm text-muted-foreground mt-2">{product.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild size="sm" className="w-full">
           <a href={`mailto:universalserviciostec@gmail.com?subject=Consulta%20sobre%20el%20servicio:%20${encodeURIComponent(product.name)}`}>
                <Mail className="mr-2 h-4 w-4" />
                Solicitar Cotización
            </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
