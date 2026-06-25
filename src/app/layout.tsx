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
    url: "https://www.instagram.com/familyfarm_bolivia/",
    siteName: "Family Farm Bolivia",
    type: "website",
    locale: "es_BO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Family Farm Bolivia | Come sin culpa.",
    description:
      "Galletas de arroz veganas, sin gluten y sin lactosa. Hechas con un solo ingrediente: arroz.",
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
