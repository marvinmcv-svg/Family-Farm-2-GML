"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { Menu, Leaf, ShoppingBag } from "lucide-react";
import { BRAND } from "@/lib/content";

const NAV_LINKS = [
  { href: "#filosofia", label: "Filosofía" },
  { href: "#productos", label: "Productos" },
  { href: "#recetas", label: "Recetas" },
  { href: "#galeria", label: "Galería" },
  { href: "#encuentranos", label: "Encuéntranos" },
];

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="#" className="flex items-center gap-2 group" aria-label="Family Farm Bolivia inicio">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-terracotta-foreground shadow-sm transition-transform group-hover:scale-105">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-base md:text-lg font-bold text-foreground">
              Family Farm
            </span>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-terracotta font-semibold">
              Bolivia
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 hover:text-terracotta transition-colors relative after:absolute after:bottom-[-6px] after:left-0 after:h-0.5 after:w-0 after:bg-terracotta after:transition-all hover:after:w-full focus-visible:outline-none focus-visible:text-terracotta focus-visible:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA — order now */}
        <div className="hidden md:flex items-center gap-3">
          <Button asChild className="bg-terracotta text-terracotta-foreground hover:bg-terracotta/90 shadow-sm">
            <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer">
              <ShoppingBag className="h-4 w-4" />
              Pedir ahora
            </a>
          </Button>
        </div>

        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-foreground"
              aria-label="Abrir menú"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] bg-card">
            <SheetTitle className="font-serif text-xl text-terracotta text-left">
              Family Farm Bolivia
            </SheetTitle>
            <nav className="mt-8 flex flex-col gap-2" aria-label="Navegación móvil">
              {NAV_LINKS.map((link) => (
                <SheetClose asChild key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-lg px-3 py-3 text-base font-medium text-foreground/90 hover:bg-beige hover:text-terracotta transition-colors"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-6 border-t border-border pt-6">
              <SheetClose asChild>
                <Button asChild className="w-full bg-terracotta text-terracotta-foreground hover:bg-terracotta/90">
                  <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer">
                    <ShoppingBag className="h-4 w-4" />
                    Pedir ahora
                  </a>
                </Button>
              </SheetClose>
              <p className="mt-4 text-xs text-muted-foreground text-center">
                {BRAND.instagramHandle}
              </p>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
