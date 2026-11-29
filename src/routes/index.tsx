import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LanguageProvider, type Language } from "@/components/landing/context";
import { Header, Hero, FloatingActions } from "@/components/landing/hero";
import { WaterEffects } from "@/components/landing/motion";
import { Categories } from "@/components/landing/categories";
import {
  About,
  Brands,
  Services,
  WhyUs,
  Process,
  BeforeAfter,
  Tips,
  Testimonials,
  FAQ,
} from "@/components/landing/sections";
import { Contact } from "@/components/landing/contact";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aliy Santexnika — sifat, ishonch va hamyonbop narx" },
      {
        name: "description",
        content:
          "Aliy santexnika do‘koni: quvurlar, kranlar, radiatorlar va hammom jihozlari. Ishonchli mahsulotlar, bepul maslahat va yetkazib berish.",
      },
      {
        name: "keywords",
        content: "santexnika do‘koni, Aliy, O‘zbekiston, quvurlar, aralashtirgichlar, radiatorlar",
      },
      { property: "og:title", content: "Aliy — ishonchli santexnika yechimlari" },
      {
        property: "og:description",
        content:
          "Uyingiz va loyihangiz uchun sifatli santexnika. Mahsulotlarni ko‘ring va bepul maslahat oling.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const [language, setLanguage] = useState<Language>("uz");
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return (
    <LanguageProvider language={language}>
      <div className="relative overflow-x-clip">
        <WaterEffects />
        <Header language={language} setLanguage={setLanguage} />
        <main>
          <Hero />
          <Brands />
          <About />
          <Categories />
          <Services />
          <WhyUs />
          <Process />
          <BeforeAfter />
          <Tips />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <FloatingActions />
      </div>
    </LanguageProvider>
  );
}
