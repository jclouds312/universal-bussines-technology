import Link from "next/link";
import { Package2, Mail, Phone, Facebook, Instagram, Linkedin, Github } from "lucide-react";

const GitLabIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
    >
        <path d="M23.955 13.587l-1.34-4.124L19.503 2.18a.563.563 0 0 0-1.07.017l-2.41 7.413H7.98l-2.41-7.413a.563.563 0 0 0-1.07-.017L1.387 9.463.045 13.587a.43.43 0 0 0 .163.535l11.4 8.55a.555.555 0 0 0 .66 0l11.4-8.55a.43.43 0 0 0 .187-.535z" />
    </svg>
);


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
              <a href="#" target="_blank" className="text-[#1877F2] hover:text-opacity-80"><Facebook className="h-6 w-6" /></a>
              <a href="#" target="_blank" className="text-[#E4405F] hover:text-opacity-80"><Instagram className="h-6 w-6" /></a>
              <a href="#" target="_blank" className="text-[#0A66C2] hover:text-opacity-80"><Linkedin className="h-6 w-6" /></a>
              <a href="#" target="_blank" className="text-[#181717] dark:text-white hover:text-opacity-80"><Github className="h-6 w-6" /></a>
              <a href="#" target="_blank" className="text-[#FC6D26] hover:text-opacity-80"><GitLabIcon className="h-6 w-6" /></a>
           </div>
        </div>
      </div>
    </footer>
  );
}
