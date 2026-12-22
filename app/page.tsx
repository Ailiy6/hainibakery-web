import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { PreOrderSteps } from "@/components/PreOrderSteps";
import { LocationSection } from "@/components/LocationSection";
import { FloatingWA } from "@/components/FloatingWA";
import { STORE_INFO } from "@/data/menuData";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <PreOrderSteps />
        <LocationSection />
      </main>
      <footer className="border-t border-stone-200 bg-white py-6 text-center text-xs text-stone-500">
        © 2026 {STORE_INFO.name} • {STORE_INFO.locationLabel}
      </footer>
      <FloatingWA />
    </div>
  );
}
