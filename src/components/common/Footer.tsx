import Link from "next/link";
import { Package2, Mail, Phone, Facebook, Instagram, Linkedin } from "lucide-react";
import { default as XIcon } from "./x-icon.svg";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Package2 className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            &copy; {new Date().getFullYear()} Universal Business Technology. Todos los derechos reservados.
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 text-sm text-muted-foreground sm:flex-row sm:gap-6">
           <div className="flex items-center gap-2">
             <Mail className="h-4 w-4" />
             <a href="mailto:universalserviciostec@gmail.com" className="hover:text-foreground">
              universalserviciostec@gmail.com
             </a>
           </div>
           <div className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            <a href="https://wa.me/573197368698" target="_blank" className="hover:text-foreground">
              +57 319 7368698
            </a>
           </div>
           <div className="flex items-center gap-4">
              <a href="#" target="_blank" className="hover:text-foreground"><Facebook className="h-5 w-5" /></a>
              <a href="#" target="_blank" className="hover:text-foreground"><Instagram className="h-5 w-5" /></a>
              <a href="#" target="_blank" className="hover:text-foreground"><Linkedin className="h-5 w-5" /></a>
               <a href="#" target="_blank" className="hover:text-foreground"><XIcon className="h-5 w-5" /></a>
           </div>
        </div>
      </div>
    </footer>
  );
}
