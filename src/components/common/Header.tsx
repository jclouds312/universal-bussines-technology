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
  AppWindow,
  Home,
  Users,
  Briefcase,
  LayoutGrid,
  FolderKanban,
  MessageSquareQuote
} from "lucide-react";
import { useAuth, useUser } from '@/firebase';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "./ThemeToggle";


export default function Header() {
  const { user } = useUser();

  const navLinks = [
    { href: "/", label: "Inicio", icon: Home, color: "text-sky-500" },
    { href: "/#about-us", label: "Nosotros", icon: Users, color: "text-orange-500" },
    { href: "/#categories", label: "Categorías", icon: LayoutGrid, color: "text-lime-500" },
    { href: "/#featured-products", label: "Servicios", icon: Briefcase, color: "text-rose-500" },
    { href: "/#portfolio", label: "Portafolio", icon: FolderKanban, color: "text-fuchsia-500" },
    { href: "/#testimonials", label: "Testimonios", icon: MessageSquareQuote, color: "text-amber-500" },
    { href: "/portfolio", label: "Proyectos", icon: AppWindow, color: "text-teal-500" },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, color: "text-indigo-500" },
  ];

  const adminLink = { href: "/admin", label: "Admin", icon: ShieldCheck, color: "text-red-500" };
  const profileLink = { href: "/profile", label: "Profile", icon: UserCheck, color: "text-green-500" };
  const loginLink = { href: "/login", label: "Login", icon: LogIn, color: "text-gray-500" };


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
            key={link.label}
            href={link.href}
            className="text-foreground/80 transition-colors hover:text-foreground font-medium text-base"
          >
            {link.label}
          </Link>
        ))}
         {user && (
          <Link href={adminLink.href} className="text-foreground/80 transition-colors hover:text-foreground font-medium text-base">
            {adminLink.label}
          </Link>
        )}
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <nav className="grid gap-4 text-lg font-medium p-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-semibold mb-4"
            >
              <Package2 className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg uppercase bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">Universal Business Technology</span>
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center gap-4 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
              >
                <link.icon className={`h-6 w-6 ${link.color}`} />
                <span className="text-lg font-medium">{link.label}</span>
              </Link>
            ))}
             {user && (
              <Link href={adminLink.href} className="flex items-center gap-4 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground">
                <adminLink.icon className={`h-6 w-6 ${adminLink.color}`} />
                 <span className="text-lg font-medium">{adminLink.label}</span>
              </Link>
            )}
             <hr className="my-4" />
             {user ? (
              <Link href={profileLink.href} className="flex items-center gap-4 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground">
                <profileLink.icon className={`h-6 w-6 ${profileLink.color}`} />
                <span className="text-lg font-medium">{profileLink.label}</span>
              </Link>
            ) : (
              <Link href={loginLink.href} className="flex items-center gap-4 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground">
                <loginLink.icon className={`h-6 w-6 ${loginLink.color}`} />
                 <span className="text-lg font-medium">{loginLink.label}</span>
              </Link>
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
