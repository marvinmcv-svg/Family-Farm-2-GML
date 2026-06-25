import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Story } from "@/components/site/story";
import { Products } from "@/components/site/products";
import { Nutrition } from "@/components/site/nutrition";
import { Recipes } from "@/components/site/recipes";
import { Gallery } from "@/components/site/gallery";
import { FindUs } from "@/components/site/find-us";
import { Footer } from "@/components/site/footer";
import { LeadModal } from "@/components/site/lead-modal";
import { WhatsAppWidget } from "@/components/site/whatsapp-widget";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Story />
        <Products />
        <Nutrition />
        <Recipes />
        <Gallery />
        <FindUs />
      </main>
      <Footer />
      <LeadModal />
      <WhatsAppWidget />
    </div>
  );
}
