import { Leaf, Instagram, Mail, MapPin, Truck, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-terracotta-foreground">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-lg font-bold">
                  Family Farm
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                  Bolivia
                </span>
              </span>
            </div>
            <p className="font-serif text-xl italic text-background/90 max-w-sm">
              “{BRAND.catchphrase}”
            </p>
            <p className="text-sm text-background/70 max-w-md leading-relaxed">
              {BRAND.tagline} Galletas de arroz veganas, sin gluten y sin
              lactosa, hechas con amor en {BRAND.base}.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hacer un pedido por WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background hover:bg-green-500 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Family Farm Bolivia"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background hover:bg-terracotta hover:text-terracotta-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Correo de contacto"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background hover:bg-terracotta hover:text-terracotta-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
              >
                <Mail className="h-5 w-5" />
              </a>
              <span className="text-sm text-background/70">
                {BRAND.instagramHandle}
              </span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-terracotta">
              Explora
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#filosofia" className="text-background/70 hover:text-terracotta transition-colors">
                  Filosofía
                </a>
              </li>
              <li>
                <a href="#productos" className="text-background/70 hover:text-terracotta transition-colors">
                  Productos
                </a>
              </li>
              <li>
                <a href="#recetas" className="text-background/70 hover:text-terracotta transition-colors">
                  Recetas
                </a>
              </li>
              <li>
                <a href="#galeria" className="text-background/70 hover:text-terracotta transition-colors">
                  Galería
                </a>
              </li>
              <li>
                <a href="#encuentranos" className="text-background/70 hover:text-terracotta transition-colors">
                  Encuéntranos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-terracotta">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-background/70">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-terracotta shrink-0" />
                <span>
                  Santa Cruz de la Sierra,
                  <br />
                  Bolivia
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-terracotta shrink-0" />
                <span>Envíos a todo el país</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-terracotta shrink-0" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-terracotta transition-colors">
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-6 text-xs text-background/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Fundado por{" "}
            {BRAND.founder}. Todos los derechos reservados.
          </p>
          <p className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-sage/20 px-2 py-0.5 text-sage-foreground">
              <Leaf className="h-3 w-3" /> 100% Vegano
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-background/10 px-2 py-0.5">
              Sin Gluten · Sin Lactosa
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
