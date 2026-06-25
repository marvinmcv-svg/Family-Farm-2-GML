"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Leaf, Wheat, MilkOff, Flame, ShoppingBag, ArrowRight } from "lucide-react";
import { useLeadStore } from "@/lib/lead-store";
import { BRAND } from "@/lib/content";

const HERO_BADGES = [
  { icon: Leaf, label: "100% Vegano" },
  { icon: Wheat, label: "Sin Gluten" },
  { icon: MilkOff, label: "Sin Lactosa" },
  { icon: Flame, label: "18 Cal" },
];

export function Hero() {
  const { openModal } = useLeadStore();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-warm-gradient"
      aria-label="Bienvenida"
    >
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-terracotta/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-sage/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 py-16 md:py-24 lg:py-28">
        {/* Copy */}
        <div className="flex flex-col gap-6 text-center lg:text-left">
          <Badge
            variant="outline"
            className="mx-auto lg:mx-0 w-fit gap-2 border-terracotta/30 bg-card/60 text-terracotta backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sage animate-pulse" />
            {BRAND.tagline} Galletas de arroz, hechas en Santa Cruz.
          </Badge>

          <h1 className="font-serif text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl text-balance">
            Galletas de arroz
            <br />
            para <span className="text-terracotta italic">come sin culpa</span>.
          </h1>

          <p className="mx-auto lg:mx-0 max-w-xl text-lg text-muted-foreground leading-relaxed">
            Hechas con <strong className="text-foreground">un solo ingrediente natural: arroz</strong>.
            Delgadas, crujientes, veganas, sin gluten, sin lactosa, no procesadas
            y sin conservantes. Creadas por nuestra familia en Santa Cruz, Bolivia.
            <span className="block mt-2 font-serif italic text-foreground">
              “{BRAND.catchphrase}”
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <Button
              asChild
              size="lg"
              className="bg-terracotta text-terracotta-foreground hover:bg-terracotta/90 shadow-md"
            >
              <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer">
                <ShoppingBag className="h-4 w-4" />
                Pedir ahora
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-terracotta/40 text-terracotta hover:bg-terracotta/10 hover:text-terracotta"
            >
              <a href="#productos">
                Ver productos
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Dietary badges */}
          <div className="mt-2 flex flex-wrap gap-2 justify-center lg:justify-start">
            {HERO_BADGES.map((b) => (
              <span
                key={b.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground/80 backdrop-blur"
              >
                <b.icon className="h-3.5 w-3.5 text-sage" />
                {b.label}
              </span>
            ))}
          </div>
        </div>

        {/* Hero video — real sunset snack moment */}
        <div className="relative">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl ring-1 ring-border bg-beige/40">
            <video
              src="/images/sunset-snack.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/idea-dinner.jpg"
              aria-label="Video de galletas de arroz Family Farm al atardecer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white/25">
                <span className="ml-0.5 h-0 w-0 border-y-[3px] border-l-[5px] border-y-transparent border-l-white" />
              </span>
              Cuando cae la tarde…
            </span>
          </div>
          {/* Floating stat card */}
          <div className="absolute -bottom-5 -left-2 sm:left-4 hidden sm:block">
            <div className="rounded-2xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur">
              <p className="font-serif text-3xl font-bold text-terracotta leading-none">
                18
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                calorías por
                <br />
                galleta
              </p>
            </div>
          </div>
          <div className="absolute -top-4 -right-2 sm:right-4">
            <div className="rounded-2xl border border-border bg-card/95 p-3 shadow-xl backdrop-blur">
              <p className="text-xs font-semibold text-sage uppercase tracking-wide">
                110 g
              </p>
              <p className="text-[11px] text-muted-foreground">por bolsa</p>
            </div>
          </div>
        </div>
      </div>

      {/* Shipping banner */}
      <div className="relative border-t border-border/60 bg-terracotta/5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-3 text-sm text-foreground/80 sm:px-6 lg:px-8">
          <span className="font-medium">🚚 Envíos a todo Bolivia</span>
          <span className="hidden sm:inline text-border">•</span>
          <button
            onClick={() => openModal()}
            className="font-semibold text-terracotta hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 rounded"
          >
            La Paz & Cochabamba: ¡próximamente! Avísame →
          </button>
        </div>
      </div>
    </section>
  );
}
