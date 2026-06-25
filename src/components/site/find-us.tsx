"use client";

import { LOCATIONS, BOUTIQUE_STORES, RETAILERS, BRAND } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Truck, Store, Bell, Clock, CheckCircle2, ExternalLink, ShoppingBag } from "lucide-react";
import { useLeadStore } from "@/lib/lead-store";

export function FindUs() {
  const { openModal } = useLeadStore();

  return (
    <section
      id="encuentranos"
      className="relative py-20 md:py-28 bg-background"
      aria-label="Encuéntranos"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
            <MapPin className="h-3.5 w-3.5" />
            Encuéntranos
          </span>
          <h2 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            De Santa Cruz para todo Bolivia
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Encuéntranos en tiendas saludables de Santa Cruz y en las principales
            cadenas. Envíos a todo el país. La Paz y Cochabamba: estamos en camino.
          </p>
        </div>

        {/* Locations grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {LOCATIONS.map((loc) => {
            const active = loc.status === "active";
            return (
              <div
                key={loc.city}
                className={`relative flex flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 ${
                  active
                    ? "border-sage/40 bg-sage/5 hover:shadow-lg"
                    : "border-dashed border-terracotta/40 bg-terracotta/5 hover:shadow-lg"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full ${
                      active ? "bg-sage/20 text-sage-foreground" : "bg-terracotta/15 text-terracotta"
                    }`}
                  >
                    {active ? <Store className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                  </span>
                  <Badge
                    variant="outline"
                    className={
                      active
                        ? "border-sage/40 bg-sage/15 text-sage-foreground"
                        : "border-terracotta/40 bg-terracotta/15 text-terracotta"
                    }
                  >
                    {active ? (
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Disponible
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Bell className="h-3 w-3" /> Próximamente
                      </span>
                    )}
                  </Badge>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-bold text-foreground">
                  {loc.city}
                </h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                  {loc.note}
                </p>

                {active ? (
                  <div className="mt-5 space-y-2">
                    {BOUTIQUE_STORES.map((store) => (
                      <div
                        key={store}
                        className="flex items-center gap-2 rounded-lg bg-card px-3 py-2 text-sm text-foreground/80 border border-border"
                      >
                        <MapPin className="h-3.5 w-3.5 text-sage" />
                        {store}
                      </div>
                    ))}
                    <p className="pt-1 text-xs text-muted-foreground">
                      Tiendas saludables en Santa Cruz. También en Hipermaxi y Farmacorp (abajo).
                    </p>
                  </div>
                ) : (
                  <Button
                    onClick={() => openModal(loc.city)}
                    className="mt-5 w-full bg-terracotta text-terracotta-foreground hover:bg-terracotta/90"
                  >
                    <Bell className="h-4 w-4" />
                    Avísame cuando llegue
                  </Button>
                )}
              </div>
            );
          })}
        </div>

        {/* Retailers with real prices */}
        <div className="mt-12 rounded-3xl border border-border bg-beige/40 p-6 md:p-8">
          <div className="flex items-center gap-2 mb-5">
            <ShoppingBag className="h-5 w-5 text-terracotta" />
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Compra online o en tienda
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {RETAILERS.map((r) => (
              <a
                key={r.name}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 transition-all hover:shadow-md hover:border-terracotta/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
              >
                <div>
                  <p className="font-serif text-lg font-bold text-foreground">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.branch}</p>
                  <p className="mt-1 text-sm font-semibold text-terracotta">
                    Bs {r.priceBs.toFixed(2).replace(".00", "")}
                  </p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-beige text-foreground/60 transition-colors group-hover:bg-terracotta group-hover:text-terracotta-foreground">
                  <ExternalLink className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Precio de referencia para la presentación Sin Sal de 110 g. Sujeto a
            disponibilidad de cada tienda.
          </p>
        </div>

        {/* Shipping banner */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-beige/40">
          <div className="grid items-center gap-6 p-6 md:grid-cols-[auto_1fr_auto] md:p-8">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-terracotta/10 text-terracotta">
              <Truck className="h-7 w-7" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                Envíos a todo el país
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                No esperes a que lleguemos a tu ciudad. Hacemos envíos nacionales
                desde Santa Cruz a todo Bolivia. Pide ahora por WhatsApp y
                coordinamos la entrega.
              </p>
            </div>
            <Button
              asChild
              className="bg-terracotta text-terracotta-foreground hover:bg-terracotta/90"
            >
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ShoppingBag className="h-4 w-4" />
                Pedir ahora
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
