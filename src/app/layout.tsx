import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// JSON-LD structured data for SEO (Organization + Product + LocalBusiness)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Family Farm Bolivia",
      founder: {
        "@type": "Person",
        name: "Sandra Da Silva Straube",
      },
      foundingLocation: {
        "@type": "Place",
        name: "Santa Cruz de la Sierra, Bolivia",
      },
      sameAs: ["https://www.instagram.com/familyfarm_bolivia/"],
      slogan: "Come sin culpa.",
    },
    {
      "@type": "Product",
      name: "Galleta de Arroz Sin Sal Family Farm",
      category: "Snack saludable",
      brand: { "@type": "Brand", name: "Family Farm Bolivia" },
      description:
        "Galletas de arroz veganas, sin gluten, sin lactosa, no procesadas y sin conservantes. Hechas con un solo ingrediente natural: arroz.",
      offers: {
        "@type": "Offer",
        price: "13.00",
        priceCurrency: "BOB",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "Store",
      name: "Family Farm Bolivia — Santa Cruz",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Santa Cruz de la Sierra",
        addressCountry: "BO",
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://familyfarmbolivia.com"),
  title: "Family Farm Bolivia | Galletas de Arroz Veganas, Sin Gluten y Sin Lactosa",
  description:
    "Galletas de arroz hechas con un solo ingrediente natural: arroz. Delgadas, crujientes, veganas, sin gluten, sin lactosa, no procesadas y sin conservantes. Come sin culpa. Hechas en Santa Cruz, Bolivia. Envíos a todo el país.",
  keywords: [
    "Galletas de arroz Bolivia",
    "Snacks sin gluten Santa Cruz",
    "Snacks veganos Bolivia",
    "Family Farm Bolivia",
    "familyfarm_bolivia",
    "Galletas sin lactosa",
    "Comida fitness Santa Cruz",
    "Postres saludables",
    "Galletas veganas Bolivia",
    "Come sin culpa",
  ],
  authors: [{ name: "Sandra Da Silva Straube" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Family Farm Bolivia | Come sin culpa.",
    description:
      "Galletas de arroz hechas con un solo ingrediente natural: arroz. Veganas, sin gluten, sin lactosa, no procesadas y sin conservantes. Hechas por nuestra familia, para tu cuerpo.",
    url: "https://familyfarmbolivia.com",
    siteName: "Family Farm Bolivia",
    type: "website",
    locale: "es_BO",
    images: [
      {
        url: "/images/product-sin-sal.webp",
        width: 1080,
        height: 1080,
        alt: "Galletas de arroz Family Farm Bolivia — Sin Sal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Family Farm Bolivia | Come sin culpa.",
    description:
      "Galletas de arroz veganas, sin gluten y sin lactosa. Hechas con un solo ingrediente: arroz.",
    images: ["/images/product-sin-sal.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        <a
          href="#inicio"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-terracotta focus:px-4 focus:py-2 focus:text-terracotta-foreground focus:shadow-lg"
        >
          Saltar al contenido
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
