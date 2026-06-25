import { Heart, ShieldCheck, Sprout } from "lucide-react";
import { BRAND } from "@/lib/content";

const PILLARS = [
  {
    icon: Heart,
    title: "Amor de familia",
    text: "Cada galleta nace en la cocina de Sandra, en Santa Cruz, con la misma receta que prepara para los suyos.",
  },
  {
    icon: ShieldCheck,
    title: "Estándares estrictos",
    text: "Sin gluten, sin lactosa, 100% vegano. No transamos en lo que importa para tu cuerpo.",
  },
  {
    icon: Sprout,
    title: "Accesible e inclusiva",
    text: "Un snack para toda la familia: sin fatiga de decisión, una porción perfecta para compartir.",
  },
];

export function Story() {
  return (
    <section
      id="filosofia"
      className="relative py-20 md:py-28 bg-background"
      aria-label="Nuestra filosofía"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Video + photo — the real origin story */}
          <div className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-border bg-beige/40">
              <video
                src="/images/origin-story.mp4"
                poster="/images/origin-story.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Video de la historia de Family Farm: el pequeño aventurero que inspiró las galletas de arroz"
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white/25">
                  <span className="ml-0.5 h-0 w-0 border-y-[3px] border-l-[5px] border-y-transparent border-l-white" />
                </span>
                Nuestra historia
              </span>
            </div>
            {/* Quote card */}
            <div className="absolute -bottom-6 right-2 sm:right-6 max-w-xs rounded-2xl border border-border bg-card p-5 shadow-xl">
              <p className="font-serif text-lg italic text-terracotta leading-snug">
                “{BRAND.catchphrase}”
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                — {BRAND.founder}, fundadora
              </p>
            </div>
          </div>

          {/* Copy */}
          <div className="order-1 lg:order-2 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/40 bg-sage/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sage-foreground">
              <Sprout className="h-3.5 w-3.5" />
              Nuestra historia
            </span>

            <h2 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Uncompromising{" "}
              <span className="text-terracotta">Wellness.</span>
            </h2>

            {/* Origin story — verbatim from IG post (Nov 15, 2024) */}
            <div className="rounded-2xl border border-terracotta/20 bg-terracotta/5 p-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-terracotta">
                Cómo empezó todo
              </p>
              <p className="mt-2 text-base text-foreground/90 leading-relaxed italic">
                “{BRAND.originStory}”
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                — {BRAND.founder} ({BRAND.founderInstagram}), fundadora
              </p>
            </div>

            <p className="text-base text-muted-foreground leading-relaxed">
              Family Farm Bolivia nace en la intersección entre el amor de
              familia y los estándares de salud más estrictos. Creemos que un
              snack puede ser delicioso, accesible e inclusivo, sin pedirte que
              elijas entre sabor y bienestar.
            </p>

            {/* Pillars */}
            <div className="grid gap-4 sm:grid-cols-3 pt-2">
              {PILLARS.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-border bg-beige/40 p-4 transition-shadow hover:shadow-md"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-serif text-base font-semibold text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-snug">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
