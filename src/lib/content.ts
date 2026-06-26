// Centralized brand content for Family Farm Bolivia
// All brand data below is sourced from the real Instagram account
// @familyfarm_bolivia and retail listings (Hipermaxi, Farmacorp).
// See scrape/compiled-data.json for full sources.

// Single source of truth for the WhatsApp ordering number.
// Used by BRAND.whatsapp below and by whatsappLink() in product cards etc.
export const WHATSAPP_NUMBER = "59175019023";

/** Build a wa.me deep link with an optional prefilled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const BRAND = {
  name: "Family Farm Bolivia",
  founder: "Sandra Da Silva Straube",
  founderInstagram: "@sandrids",
  partner: "Jorge Rojas Ruiz",
  base: "Santa Cruz de la Sierra, Bolivia",
  // Real tagline from the Instagram bio
  tagline: "Come sin culpa.",
  taglineEnglish: "Eat without guilt.",
  concept: "Uncompromising Wellness.",
  catchphrase: "Hecho por nuestra familia, para tu cuerpo.",
  // Real Instagram handle (verified via web search)
  instagram: "https://www.instagram.com/familyfarm_bolivia/",
  instagramHandle: "@familyfarm_bolivia",
  // IG DM deep link for ordering (mobile + desktop)
  instagramDm: "https://ig.me/m/familyfarm_bolivia",
  // WhatsApp ordering — real number +591 75019023
  whatsapp: whatsappLink("¡Hola Family Farm! Quiero hacer un pedido de galletas de arroz 🌾"),
  whatsappNumber: "+591 75019023",
  email: "hola@familyfarmbolivia.com",
  // Real origin story, verbatim from IG post (Nov 15, 2024, shortcode DCZ13xAJ2Fi)
  originStory:
    "La historia de Family Farm comenzó aquí, con nuestro pequeño aventurero en la foto. Descubrimos que tenía alergia a la proteína de la leche de vaca, y entonces fue cuando empezamos a buscar opciones saludables, veganas y sin ingredientes ocultos para él. Queríamos algo que no solo fuera delicioso, si no también seguro y lleno de amor. Así nacieron nuestras galletas de arroz, veganas, no procesadas y sin conservantes.",
} as const;

export type ProductVariant = {
  id: string;
  name: string;
  english: string;
  tagline: string;
  description: string;
  image: string;
  accent: "sage" | "terracotta" | "caramel";
  available: boolean; // currently in retail
  weight?: string;
  priceBs?: number;
};

export const PRODUCTS: ProductVariant[] = [
  {
    id: "sin-sal",
    name: "Sin Sal",
    english: "Plain",
    tagline: "Pureza. El lienzo perfecto.",
    description:
      "Nuestra galleta Sin Sal es el lienzo perfecto para tus toppings favoritos. Hecha con un solo ingrediente natural: arroz. Delgada, crujiente, sin sal y sin culpa.",
    image: "/images/product-sin-sal.webp",
    accent: "sage",
    available: true,
    weight: "110 g",
    priceBs: 13,
  },
  {
    id: "con-sal",
    name: "Con Sal",
    english: "Salty",
    tagline: "El antojo que se conquista.",
    description:
      "Para el antojo salado. Crujiente, dorada y con el toque justo de sal marina. El snack ideal post-entrenamiento.",
    image: "/images/product-con-sal.webp",
    accent: "terracotta",
    available: true,
    weight: "110 g",
    priceBs: 13,
  },
  {
    id: "dulce",
    name: "Dulce",
    english: "Sweet",
    tagline: "Indulgencia sin culpa.",
    description:
      "Un dulce capricho con un toque de canela y miel. Devuelve la alegría del crujido dulce, sin lácteos ni gluten.",
    image: "/images/product-sin-sal.webp",
    accent: "caramel",
    available: false,
  },
];

export type Recipe = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  base: string;
  toppings: string[];
  prepTime: string;
};

export const RECIPES: Recipe[] = [
  {
    id: "antioxidant",
    title: "La Explosión Antioxidante",
    subtitle: "The Antioxidant Blast",
    description:
      "¿Antojo de dulce sin culpa? Nuestra galleta Sin Sal es el lienzo perfecto. Capa de queso crema, frutas frescas y un toque de miel. Solo 18 calorías por base. ¡Pura energía!",
    image: "/images/idea-dessert-1.jpg",
    imageAlt:
      "Galleta de arroz Sin Sal cubierta con fresas, arándanos y un hilo de miel",
    base: "Galleta Sin Sal + Queso crema (sin lactosa)",
    toppings: ["Fresas frescas en rodajas", "Arándanos", "Hilo de miel o agave"],
    prepTime: "2 min",
  },
  {
    id: "grandma",
    title: "El Desayuno de la Abuela",
    subtitle: "Grandma's Breakfast Crunch",
    description:
      "Manjear no tiene que ser pecado. Te mostramos cómo transformar nuestra galletita de arroz en un postre o desayuno lleno de fibra y sabor.",
    image: "/images/idea-transform.jpg",
    imageAlt:
      "Galleta de arroz con rodajas de manzana, granola, pasas y miel",
    base: "Galleta Sin Sal + Queso crema",
    toppings: ["Manzana en rodajas finas", "Pasas", "Granola", "Miel"],
    prepTime: "3 min",
  },
  {
    id: "platter",
    title: "La Tabla de Tres Minutos",
    subtitle: "The 3-Minute Platter",
    description:
      "Cuando vienen visitas y no sabes qué ofrecer... ¡Family Farm al rescate! Tres combinaciones dulces, saludables y listas en 3 minutos. Sin gluten, sin lactosa, 100% deliciosas.",
    image: "/images/recipe-platter.jpg",
    imageAlt:
      "Tabla con tres galletas de arroz decoradas con frutas, granola y miel",
    base: "Tres galletas Sin Sal",
    toppings: [
      "Fresa y miel",
      "Pera y nueces picadas",
      "Arándanos y granola",
    ],
    prepTime: "3 min",
  },
];

export type NutritionBadge = {
  icon: string;
  label: string;
  sublabel: string;
  variant: "sage" | "terracotta" | "beige";
};

export const NUTRITION_BADGES: NutritionBadge[] = [
  {
    icon: "Leaf",
    label: "100% Vegano",
    sublabel: "Producto Vegano",
    variant: "sage",
  },
  {
    icon: "Wheat",
    label: "Sin Gluten",
    sublabel: "Gluten-Free",
    variant: "sage",
  },
  {
    icon: "MilkOff",
    label: "Sin Lactosa",
    sublabel: "Lactose-Free",
    variant: "sage",
  },
  {
    icon: "Flame",
    label: "18 Calorías",
    sublabel: "Por galleta",
    variant: "terracotta",
  },
  {
    icon: "Package",
    label: "20 Galletas",
    sublabel: "Por bolsa",
    variant: "beige",
  },
];

export type Location = {
  city: string;
  status: "active" | "coming-soon";
  note: string;
};

// Real points of sale per the Instagram bio: "Macarena - Greenhouse - Zucchini"
// plus retail chains confirmed via Hipermaxi & Farmacorp product listings.
export const BOUTIQUE_STORES = ["Macarena", "Greenhouse", "Zucchini"] as const;

export type Retailer = {
  name: string;
  branch: string;
  priceBs: number;
  url?: string;
};

export const RETAILERS: Retailer[] = [
  {
    name: "Hipermaxi",
    branch: "Cambódromo, Santa Cruz",
    priceBs: 13,
    url: "https://hipermaxi.com/santa-cruz/hipermaxi-cambodromo/producto/025117/galleta-family-farm-arroz-sin-sal-110-gr",
  },
  {
    name: "Farmacorp",
    branch: "cadena en Santa Cruz",
    priceBs: 13.5,
    url: "https://farmacorp.com/products/7779604240015",
  },
];

export const LOCATIONS: Location[] = [
  {
    city: "Santa Cruz de la Sierra",
    status: "active",
    note: "Nuestro hogar. Encuéntranos en Macarena, Greenhouse y Zucchini, además de Hipermaxi y Farmacorp.",
  },
  {
    city: "La Paz",
    status: "coming-soon",
    note: "Próximamente. ¡Déjanos tu correo y te avisamos!",
  },
  {
    city: "Cochabamba",
    status: "coming-soon",
    note: "Próximamente. Sé de los primeros en probarnos.",
  },
];

export const COMING_SOON_CITIES = ["La Paz", "Cochabamba"];

// Gallery / social inspiration — real Instagram-style snack ideas
// (a mix of sweet & savory combos on the rice crackers)
export type GalleryItem = {
  id: string;
  image: string;
  imageAlt: string;
  caption: string;
  tag: "Dulce" | "Salado" | "Cena";
  emoji: string;
};

export const GALLERY: GalleryItem[] = [
  {
    id: "frescura",
    image: "/images/recipe-strawberry.jpg",
    imageAlt:
      "Galleta de arroz con fresas jugosas, arándanos y miel",
    caption: "Un toque de frescura para alegrar tu día",
    tag: "Dulce",
    emoji: "🍓",
  },
  {
    id: "postre-saludable",
    image: "/images/idea-dessert-2.jpg",
    imageAlt:
      "Galleta de arroz con manzana, granola, pasas y miel como postre saludable",
    caption: "Postre saludable o snack perfecto en minutos",
    tag: "Dulce",
    emoji: "🍎",
  },
  {
    id: "desayuno-salado",
    image: "/images/recipe-breakfast.jpg",
    imageAlt:
      "Galletas de arroz con tocino, huevos revueltos, palta y brotes para un desayuno completo",
    caption: "¿No sabés qué desayunar? Una receta que cambiará tu mañana",
    tag: "Salado",
    emoji: "🥑",
  },
  {
    id: "salmon-guac",
    image: "/images/idea-savory.jpg",
    imageAlt:
      "Galletas de arroz con guacamole, salmón y hierbas",
    caption: "Reto para los amantes del snack: palta y salmón",
    tag: "Salado",
    emoji: "🐠",
  },
  {
    id: "uchuva",
    image: "/images/idea-uchuva.jpg",
    imageAlt:
      "Galleta de arroz con queso crema y mermelada de uchuva",
    caption: "Galletas de arroz con mermelada de uchuva. ¡El balance perfecto!",
    tag: "Dulce",
    emoji: "🌾",
  },
  {
    id: "cena",
    image: "/images/idea-dinner.jpg",
    imageAlt:
      "Galletas de arroz con jamón curado, huevo poché y brotes para una cena rápida",
    caption: "¿No sabés qué cenar? La solución perfecta después de un día largo",
    tag: "Cena",
    emoji: "🌙",
  },
];
