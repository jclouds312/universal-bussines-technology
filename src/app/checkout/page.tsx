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
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}><path d="M3.32962 18.6538L6.4608 3.62725C6.54942 3.20803 6.9208 2.91504 7.3516 2.91504H16.1437C19.4674 2.91504 22.0461 5.34842 21.6025 8.62569C21.148 12.022 18.2581 14.585 14.896 14.585H9.68267L8.89323 18.6538H8.8924C8.80461 19.0738 8.43239 19.366 8.00078 19.366H4.21876C3.78715 19.366 3.41493 19.0738 3.32712 18.6538H3.32962Z" fill="#253B80"></path><path d="M9.68278 14.585L8.89334 18.6538H8.89251C8.80472 19.0738 8.4325 19.366 8.00089 19.366H4.21887C3.78726 19.366 3.41504 19.0738 3.32723 18.6538L5.35334 8.27188C5.44115 7.85187 5.81337 7.55966 6.24498 7.55966H10.027C13.2389 7.55966 15.656 9.87328 15.2639 13.0452C14.9398 15.6033 12.5936 17.2917 10.027 17.2917H8.5601L9.68278 14.585Z" fill="#179BD7"></path><path d="M21.6025 8.62569L19.5764 19.0077C19.4886 19.4277 19.1164 19.72 18.6848 19.72H14.9028C14.4712 19.72 14.099 19.4277 14.0112 19.0077L13.2217 14.9394H13.2226C13.1348 14.5194 13.507 14.2272 13.9386 14.2272H14.896C18.2581 14.585 21.148 12.022 21.6025 8.62569Z" fill="#222D65"></path></svg>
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
          <Card className="glassmorphism neon-border-card">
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
              Proceso de Pago
            </h2>
            <p className="mt-2 text-muted-foreground">
              Una vez acordada la cotización, podrás realizar el pago para
              iniciar el proyecto.
            </p>
          </div>
          <Card className="flex flex-col glassmorphism neon-border-card">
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
                <p className="font-semibold">Pago con PayPal</p>
                <p className="text-sm text-muted-foreground">
                  Aceptamos pagos a través de PayPal. Puedes usar tu saldo o
                  tarjeta de crédito/débito. Te enviaremos un enlace de pago a: <span className="font-bold">universalserviciostec@gmail.com</span>
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                className="w-full border-[#0070BA] bg-[#FFC439] text-[#0070BA] hover:bg-[#FFD98A] dark:bg-[#FFC439] dark:text-[#003087] dark:hover:bg-[#fdd168]"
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
