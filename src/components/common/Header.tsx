"use client";

import Link from "next/link";
import {
  Menu,
  Package2,
  Search,
  User,
  Mail,
  LayoutDashboard,
  ShieldCheck,
  LogIn,
  UserCheck,
  AppWindow
} from "lucide-react";
import { useAuth, useUser } from '@/firebase';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "./ThemeToggle";


export default function Header() {
  const { user } = useUser();

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/#about-us", label: "Nosotros" },
    { href: "/#categories", label: "Categorías" },
    { href: "/#featured-products", label: "Servicios" },
    { href: "/#portfolio", label: "Portafolio" },
    { href: "/#testimonials", label: "Testimonios" },
    { href: "/portfolio", label: "Proyectos" },
    { href: "/dashboard", label: "Dashboard" },
  ];

  if (user) {
    navLinks.push({ href: "/admin", label: "Admin" });
  }

  return (
    <header className="sticky top-0 flex h-20 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 z-50">
      <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold md:text-base"
        >
          <Package2 className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl uppercase bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">Universal Business Technology</span>
        </Link>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-foreground/80 transition-colors hover:text-foreground font-medium text-base"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-semibold"
            >
              <Package2 className="h-6 w-6 text-primary" />
              <span className="sr-only">Universal Business Technology</span>
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
             {user ? (
              <Link href="/profile" className="text-muted-foreground hover:text-foreground">Profile</Link>
            ) : (
              <Link href="/login" className="text-muted-foreground hover:text-foreground">Login</Link>
            )}
          </nav>
        </SheetContent>
      </Sheet>
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <form className="ml-auto flex-1 sm:flex-initial">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar servicios..."
              className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]"
            />
          </div>
        </form>
         <Button asChild variant="outline" size="icon" className="text-primary border-primary/50 hover:bg-primary/10">
            <a href="mailto:universalserviciostec@gmail.com">
                <Mail className="h-5 w-5" />
                <span className="sr-only">Contacto</span>
            </a>
        </Button>
        {user && (
           <Button asChild variant="outline" size="icon" className="text-primary border-primary/50 hover:bg-primary/10">
              <Link href="/admin">
                <ShieldCheck className="h-5 w-5" />
                <span className="sr-only">Admin</span>
              </Link>
            </Button>
        )}
        <Button asChild variant="outline" size="icon" className="text-primary border-primary/50 hover:bg-primary/10">
          <Link href={user ? "/profile" : "/login"}>
            {user ? <UserCheck className="h-5 w-5" /> : <LogIn className="h-5 w-5" />}
            <span className="sr-only">{user ? "Profile" : "Login"}</span>
          </Link>
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
