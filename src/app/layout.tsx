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

export const metadata: Metadata = {
  title: "Family Farm Bolivia | Galletas de Arroz Veganas, Sin Gluten y Sin Lactosa",
  description:
    "Snacks sin gluten, veganos y sin lactosa hechos con amor en Santa Cruz, Bolivia. Galletas de arroz con solo 18 calorías. 3 sabores: Sin Sal, Salado y Dulce. Envíos a todo el país.",
  keywords: [
    "Galletas de arroz Bolivia",
    "Snacks sin gluten Santa Cruz",
    "Snacks veganos Bolivia",
    "Family Farm Bolivia",
    "Galletas sin lactosa",
    "Comida fitness Santa Cruz",
    "Postres saludables",
    "Galletas veganas Bolivia",
  ],
  authors: [{ name: "Sandra Da Silva Straube" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Family Farm Bolivia | Snacks Without Borders. Tastes Like Home.",
    description:
      "Galletas de arroz 100% veganas, sin gluten y sin lactosa. Solo 18 calorías por galleta. Hechas por nuestra familia, para tu cuerpo.",
    url: "https://familyfarmbolivia.com",
    siteName: "Family Farm Bolivia",
    type: "website",
    locale: "es_BO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Family Farm Bolivia | Snacks Without Borders",
    description:
      "Galletas de arroz veganas, sin gluten y sin lactosa. 18 calorías. 3 sabores.",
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
        {children}
        <Toaster />
      </body>
    </html>
  );
}
