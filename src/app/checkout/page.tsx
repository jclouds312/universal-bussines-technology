'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';

const PayPalIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path
      fill="#003087"
      d="M23.39 6.27a2.62 2.62 0 0 0-2.34-1.25H6.84a.34.34 0 0 0-.33.39l1.12 7.1a.57.57 0 0 0 .56.48h8.26c2.8 0 4.2-1.93 4.4-4.22.18-2.4-1.5-3.5-3.3-3.5h-1.3a.46.46 0 0 1-.45-.38l-.22-1.42a.46.46 0 0 1 .45-.55h2.15c.93 0 1.25.43 1.13 1.42z"
    ></path>
    <path
      fill="#009cde"
      d="m21.17 8.35-1-6.14a.46.46 0 0 0-.45-.38h-2.15a.46.46 0 0 0-.45.55l.22 1.42a.46.46 0 0 1-.45.38h1.3c2.06 0 3.12 1.34 2.94 3.73-.13 1.6-1.33 2.42-2.7 2.42H10.1a.34.34 0 0 0-.33.39L8.65 20a.46.46 0 0 0 .45.53h2.94l.8-4.9a.57.57 0 0 1 .56-.48h.63c2.78 0 4.19-1.93 4.4-4.22.18-2.39-1.5-3.5-3.26-3.5z"
    ></path>
    <path
      fill="#002f86"
      d="M8.65 20a.46.46 0 0 0 .45.53h2.94c.3 0 .42-.25.38-.52l-2-12.23a.46.46 0 0 0-.45-.38h-2.9a.34.34 0 0 0-.33.39z"
    ></path>
  </svg>
);

export default function CheckoutPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:px-6">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div className="text-center md:text-left">
            <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Solicitud de Servicio a Medida
            </h1>
            <p className="mt-2 text-muted-foreground">
              Completa el formulario para describir tu proyecto o reserva. Nos
              pondremos en contacto contigo a la brevedad con una cotización.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Detalles del Pedido</CardTitle>
              <CardDescription>
                Proporciónanos la mayor cantidad de detalles posible.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre Completo</Label>
                <Input id="name" placeholder="Juan Pérez" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input id="email" type="email" placeholder="juan.perez@email.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="service">Servicio de Interés</Label>
                <Input id="service" placeholder="Ej: Plataforma E-commerce, Diseño Gráfico, Marketing Digital" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="details">Descripción del Proyecto</Label>
                <Textarea
                  id="details"
                  placeholder="Describe las funcionalidades, objetivos y cualquier otro detalle relevante de tu proyecto..."
                  className="min-h-[120px]"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Enviar Solicitud</Button>
            </CardFooter>
          </Card>
        </div>
        <div className="space-y-6">
          <div className="text-center md:text-left">
            <h2 className="font-headline text-2xl font-bold tracking-tight">
              Proceso de Pago y Reserva
            </h2>
            <p className="mt-2 text-muted-foreground">
              Una vez acordada la cotización, podrás realizar el pago para
              iniciar el proyecto.
            </p>
          </div>
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Opciones de Pago</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="space-y-2">
                <p className="font-semibold">Transferencia Bancaria</p>
                <p className="text-sm text-muted-foreground">
                  Te proporcionaremos los datos bancarios por correo electrónico
                  para que puedas realizar la transferencia.
                </p>
              </div>
              <Separator />
              <div className="space-y-2">
                <p className="font-semibold">PayPal</p>
                <p className="text-sm text-muted-foreground">
                  Aceptamos pagos a través de PayPal. Puedes usar tu saldo o
                  tarjeta de crédito/débito.
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                className="w-full border-blue-600 bg-blue-50 text-blue-900 hover:bg-blue-100 dark:border-blue-400 dark:bg-blue-950 dark:text-blue-200 dark:hover:bg-blue-900"
              >
                <PayPalIcon className="mr-2 h-6 w-6" />
                Pagar con PayPal (Conceptual)
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
