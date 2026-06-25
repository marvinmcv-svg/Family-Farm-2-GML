import { RECIPES } from "@/lib/content";
import { Clock, ChefHat } from "lucide-react";

export function Recipes() {
  return (
    <section
      id="recetas"
      className="relative py-20 md:py-28 bg-warm-gradient"
      aria-label="Recetas"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
            <ChefHat className="h-3.5 w-3.5" />
            The Plain Canvas
          </span>
          <h2 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            El lienzo perfecto para tu creatividad
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Nuestra galleta Sin Sal es una página en blanco. Tres ideas dulces,
            saludables y listas en minutos.
          </p>
        </div>

        {/* Recipe grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {RECIPES.map((recipe, i) => (
            <article
              key={recipe.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={recipe.image}
                  alt={`Receta: ${recipe.title}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 font-serif text-sm font-bold text-terracotta shadow">
                  {i + 1}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-xs font-medium text-foreground/80 backdrop-blur">
                  <Clock className="h-3 w-3" />
                  {recipe.prepTime}
                </span>
                <h3 className="absolute bottom-3 left-3 right-12 font-serif text-lg font-bold text-white drop-shadow-md leading-tight">
                  {recipe.title}
                </h3>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                  {recipe.subtitle}
                </p>
                <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                  {recipe.description}
                </p>

                <div className="mt-4 space-y-2 border-t border-border pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Base
                  </p>
                  <p className="text-sm font-medium text-foreground">{recipe.base}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Toppings
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {recipe.toppings.map((t) => (
                      <li
                        key={t}
                        className="inline-flex items-center rounded-full bg-beige px-2.5 py-1 text-xs font-medium text-foreground/80"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
