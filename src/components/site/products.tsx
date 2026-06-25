"use client";

import { PRODUCTS } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, ShoppingBag, Bell } from "lucide-react";
import { useLeadStore } from "@/lib/lead-store";

const accentMap: Record<
  string,
  { ring: string; chip: string; dot: string; label: string }
> = {
  sage: {
    ring: "hover:ring-sage/40",
    chip: "bg-sage/15 text-sage-foreground",
    dot: "bg-sage",
    label: "Puro",
  },
  terracotta: {
    ring: "hover:ring-terracotta/40",
    chip: "bg-terracotta/15 text-terracotta",
    dot: "bg-terracotta",
    label: "Con Sal",
  },
  caramel: {
    ring: "hover:ring-amber-400/40",
    chip: "bg-amber-100 text-amber-800",
    dot: "bg-amber-400",
    label: "Dulce",
  },
};

export function Products() {
  return (
    <section
      id="productos"
      className="relative py-20 md:py-28 bg-beige/40"
      aria-label="Nuestros productos"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
            Una porción perfecta
          </span>
          <h2 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Sin Sal, Con Sal y Dulce. Una porción perfecta.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Una sola presentación de 110 g. Elige tu estado de ánimo: pureza,
            antojo o indulgencia. Todas veganas, sin gluten y sin lactosa.
          </p>
        </div>

        {/* Featured product banner — real packaged product */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="grid items-center gap-0 md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto md:h-full min-h-[280px] overflow-hidden bg-beige/40">
              <img
                src="/images/product-intro.jpg"
                alt="Paquete de galletas de arroz Family Farm en la mano"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-10 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-sage/40 bg-sage/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sage-foreground">
                Delgadas · Crujientes · Sin culpa
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground leading-tight">
                El snack que estabas esperando
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Nuestras galletas de arroz de Family Farm son delgadas, crujientes
                y hechas con <strong className="text-foreground">un solo ingrediente
                natural: arroz</strong>. Veganas, sin gluten, sin lactosa, no
                procesadas y sin conservantes. Para que comas sin culpa en
                cualquier momento del día.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <div>
                  <p className="font-serif text-2xl font-bold text-terracotta">1</p>
                  <p className="text-xs text-muted-foreground">ingrediente</p>
                </div>
                <div className="border-l border-border pl-4">
                  <p className="font-serif text-2xl font-bold text-terracotta">110g</p>
                  <p className="text-xs text-muted-foreground">por bolsa</p>
                </div>
                <div className="border-l border-border pl-4">
                  <p className="font-serif text-2xl font-bold text-terracotta">Bs 13</p>
                  <p className="text-xs text-muted-foreground">precio ref.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PRODUCTS.map((product, i) => {
            const a = accentMap[product.accent];
            return (
              <article
                key={product.id}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm ring-1 ring-transparent transition-all duration-300 hover:shadow-xl ${a.ring}`}
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden bg-beige/40">
                  <img
                    src={product.image}
                    alt={`Galleta de arroz Family Farm Bolivia sabor ${product.name}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${a.chip}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${a.dot}`} />
                      {a.label}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
                    {product.available ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-sage/90 px-2.5 py-1 text-[11px] font-semibold text-sage-foreground backdrop-blur">
                        <Check className="h-3 w-3" /> Disponible
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-terracotta/90 px-2.5 py-1 text-[11px] font-semibold text-terracotta-foreground backdrop-blur">
                        <Sparkles className="h-3 w-3" /> Próximamente
                      </span>
                    )}
                    {product.available && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-medium text-foreground/70 backdrop-blur">
                        18 cal c/u
                      </span>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      {product.name}
                    </h3>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">
                      {product.english}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-terracotta">
                    {product.tagline}
                  </p>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {["Vegano", "Sin Gluten", "Sin Lactosa", "No procesadas", "Sin conservantes"].map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="gap-1 border-sage/30 bg-sage/10 text-sage-foreground font-normal"
                      >
                        <Check className="h-3 w-3" />
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {product.available ? (
                    <>
                      <p className="mt-4 text-xs text-muted-foreground">
                        Bolsa de {product.weight} · <span className="font-semibold text-terracotta">Bs {product.priceBs}</span> · 20 galletas
                      </p>
                      <OrderButton flavor={product.name} className="mt-4" />
                    </>
                  ) : (
                    <ComingSoonButton flavor={product.name} />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OrderButton({ flavor, className }: { flavor: string; className?: string }) {
  const msg = encodeURIComponent(
    `¡Hola Family Farm! Quiero pedir galletas de arroz sabor ${flavor} 🌾`
  );
  return (
    <Button asChild className={`bg-terracotta text-terracotta-foreground hover:bg-terracotta/90 ${className ?? ""}`}>
      <a href={`https://wa.me/59170000000?text=${msg}`} target="_blank" rel="noopener noreferrer">
        <ShoppingBag className="h-4 w-4" />
        Pedir ahora
      </a>
    </Button>
  );
}

function ComingSoonButton({ flavor }: { flavor: string }) {
  const { openModal } = useLeadStore();
  return (
    <Button
      onClick={() => openModal()}
      variant="outline"
      className="mt-4 border-terracotta/40 text-terracotta hover:bg-terracotta/10 hover:text-terracotta"
    >
      <Bell className="h-4 w-4" />
      Avísame cuando esté
    </Button>
  );
}
