import { Leaf, Wheat, MilkOff, Flame, Package } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Leaf,
    value: "100%",
    label: "Vegano",
    sub: "Producto Vegano",
    tone: "sage",
  },
  {
    icon: Wheat,
    value: "0g",
    label: "Gluten",
    sub: "Sin Gluten · Gluten-Free",
    tone: "sage",
  },
  {
    icon: MilkOff,
    value: "0%",
    label: "Lactosa",
    sub: "Sin Lactosa · Lactose-Free",
    tone: "sage",
  },
  {
    icon: Flame,
    value: "18",
    label: "Calorías",
    sub: "Por galleta",
    tone: "terracotta",
  },
  {
    icon: Package,
    value: "20",
    label: "Galletas",
    sub: "Por bolsa",
    tone: "beige",
  },
] as const;

const toneMap: Record<string, string> = {
  sage: "bg-sage/15 text-sage-foreground border-sage/30",
  terracotta: "bg-terracotta/10 text-terracotta border-terracotta/30",
  beige: "bg-beige text-foreground border-border",
};

export function Nutrition() {
  return (
    <section
      className="relative py-20 md:py-24 bg-background"
      aria-label="Información nutricional"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-sage/40 bg-sage/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sage-foreground">
            Lo que tu cuerpo merece
          </span>
          <h2 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Bienestar que puedes contar
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Sin etiquetas que leer con lupa. Estos son los números que importan.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.label}
              className={`flex flex-col items-center justify-center rounded-2xl border p-6 text-center transition-transform hover:-translate-y-1 ${toneMap[h.tone]}`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-card shadow-sm">
                <h.icon className="h-6 w-6 text-terracotta" />
              </span>
              <p className="mt-4 font-serif text-4xl font-bold leading-none text-foreground">
                {h.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {h.label}
              </p>
              <p className="mt-1 text-xs text-muted-foreground leading-snug">
                {h.sub}
              </p>
            </div>
          ))}
        </div>

        {/* personas strip */}
        <div className="mt-16 rounded-3xl border border-border bg-beige/40 p-6 md:p-10">
          <h3 className="text-center font-serif text-2xl font-semibold text-foreground">
            Hecho para cada cuerpo
          </h3>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Fitness Local",
                profile: "Profesional joven en Santa Cruz",
                pain: "Snacks GF/LF aburridos o difíciles de encontrar.",
                solution: "Crujiente y portable. Sabor Con Sal para el antojo post-entreno.",
              },
              {
                title: "Papá/Mamá Consciente",
                profile: "Hijos con sensibilidades alimentarias",
                pain: "Difícil encontrar snacks seguros y atractivos.",
                solution: "Un snack seguro para toda la familia, una sola porción.",
              },
              {
                title: "Explorador Wellness",
                profile: "Intolerancia al gluten o lactosa",
                pain: "Extraña la textura crujiente y el sabor.",
                solution: "Devuelve la alegría del crujido. Dulce para un capricho.",
              },
            ].map((p) => (
              <div key={p.title} className="rounded-2xl bg-card p-5 border border-border">
                <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                  {p.title}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">{p.profile}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground/80">Reto:</span> {p.pain}
                </p>
                <p className="mt-2 text-sm text-foreground/80">
                  <span className="font-medium text-sage-foreground">Solución:</span>{" "}
                  {p.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
