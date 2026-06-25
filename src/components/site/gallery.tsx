import { GALLERY, BRAND } from "@/lib/content";
import { Instagram, Sparkles } from "lucide-react";

export function Gallery() {
  return (
    <section
      id="galeria"
      className="relative py-20 md:py-28 bg-beige/40"
      aria-label="Galería de inspiración"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
            <Sparkles className="h-3.5 w-3.5" />
            Inspiración real
          </span>
          <h2 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Una galleta, infinitas combinaciones
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Dulces o saladas, para el desayuno, el snack o la cena. Así es como
            nuestra comunidad disfruta Family Farm a toda hora.
          </p>
        </div>

        {/* Gallery grid — real social photos (sweet, savory & dinner ideas) */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-6">
          {GALLERY.map((item) => {
            const tagStyle =
              item.tag === "Salado"
                ? "bg-terracotta/85 text-white"
                : item.tag === "Cena"
                ? "bg-foreground/85 text-background"
                : "bg-sage/85 text-sage-foreground";
            return (
              <figure
                key={item.id}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-square overflow-hidden bg-beige/40">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  {/* Tag chip */}
                  <span
                    className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur ${tagStyle}`}
                  >
                    {item.emoji} {item.tag}
                  </span>
                  {/* Caption overlay */}
                  <figcaption className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-xs font-medium text-white leading-snug drop-shadow-md line-clamp-3">
                      {item.caption}
                    </p>
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>

        {/* Instagram CTA */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-6 text-center sm:flex-row sm:gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-terracotta to-sage text-white">
            <Instagram className="h-5 w-5" />
          </span>
          <div className="sm:text-left">
            <p className="font-serif text-lg font-semibold text-foreground">
              Síguenos en Instagram
            </p>
            <p className="text-sm text-muted-foreground">
              Más ideas en el highlight “Recetas” · {BRAND.instagramHandle}
            </p>
          </div>
          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver más recetas en Instagram de Family Farm Bolivia"
            className="ml-0 sm:ml-auto inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-terracotta-foreground shadow-sm transition-colors hover:bg-terracotta/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
          >
            <Instagram className="h-4 w-4" />
            Ver más en Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
