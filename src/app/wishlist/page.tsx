import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12 text-center">
            <h1 className="text-3xl font-bold mb-4 font-headline">Página no Aplicable</h1>
            <p className="text-muted-foreground mb-8">Nuestros servicios son personalizados y no utilizan una lista de deseos. Contáctanos para discutir tus necesidades.</p>
             <Button asChild>
                <Link href="/">Volver al Inicio</Link>
            </Button>
        </div>
    )
}
