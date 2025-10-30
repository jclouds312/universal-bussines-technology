import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 text-center">
      <h1 className="text-3xl font-bold mb-4 font-headline">Contáctanos para Comprar</h1>
      <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
        Todos nuestros servicios y software se cotizan de forma personalizada para asegurar que obtengas exactamente lo que necesitas. Por favor, contáctanos para discutir tu proyecto y recibir una cotización.
      </p>
      <div className="flex justify-center gap-4">
        <Button asChild size="lg">
          <a href="mailto:universalserviciostec@gmail.com?subject=Solicitud%20de%20Cotización">
            <Mail className="mr-2 h-5 w-5" />
            Enviar un Correo
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">Volver al Inicio</Link>
        </Button>
      </div>
    </div>
  );
}
