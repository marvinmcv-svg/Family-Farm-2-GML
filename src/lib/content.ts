// Centralized brand content for Family Farm Bolivia

export const BRAND = {
  name: "Family Farm Bolivia",
  founder: "Sandra Da Silva Straube",
  base: "Santa Cruz de la Sierra, Bolivia",
  tagline: "Snacks Without Borders. Tastes Like Home.",
  catchphrase: "Hecho por nuestra familia, para tu cuerpo.",
  concept: "Uncompromising Wellness.",
  instagram: "https://instagram.com/familyfarmbolivia",
  instagramHandle: "@familyfarmbolivia",
  email: "hola@familyfarmbolivia.com",
  // Real brand origin: Sandra's child had a milk-protein allergy, which
  // inspired a snack that the whole family — not just the allergic child —
  // could safely enjoy.
  originStory:
    "La historia de Family Farm comenzó con nuestro pequeño aventurero. Cuando descubrimos que tenía alergia a la proteína de la leche, busquémos un snack que toda la familia pudiera compartir: sin lactosa, sin gluten, 100% vegano. Esa receta, nacida del amor de madre, se convirtió en Family Farm Bolivia.",
} as const;

export type ProductVariant = {
  id: string;
  name: string;
  english: string;
  tagline: string;
  description: string;
  image: string;
  accent: "sage" | "terracotta" | "caramel";
};

export const PRODUCTS: ProductVariant[] = [
  {
    id: "plain",
    name: "Sin Sal",
    english: "Plain",
    tagline: "Pureza. El lienzo perfecto.",
    description:
      "Nuestra galleta Sin Sal es el lienzo perfecto para tus toppings favoritos. Sin sal, sin culpa, toda la libertad para crear.",
    image: "/images/product-plain.png",
    accent: "sage",
  },
  {
    id: "salty",
    name: "Salado",
    english: "Salty",
    tagline: "El antojo que se conquista.",
    description:
      "Para el antojo salado. Crujiente, dorada y con el toque justo de sal marina. El snack ideal post-entrenamiento.",
    image: "/images/product-salty.png",
    accent: "terracotta",
  },
  {
    id: "sweet",
    name: "Dulce",
    english: "Sweet",
    tagline: "Indulgencia sin culpa.",
    description:
      "Un dulce capricho con un toque de canela y miel. Devuelve la alegría del crujido dulce, sin lácteos ni gluten.",
    image: "/images/product-sweet.png",
    accent: "caramel",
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

export const LOCATIONS: Location[] = [
  {
    city: "Santa Cruz de la Sierra",
    status: "active",
    note: "3 puntos de venta físicos. Nuestro hogar.",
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
  tag: "Dulce" | "Salado";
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
      "Galleta de arroz con palta, tomates secos y brotes para un desayuno salado",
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
];
