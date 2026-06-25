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
    image: "/images/recipe-1.png",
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
    image: "/images/recipe-2.png",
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
    image: "/images/recipe-3.png",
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
