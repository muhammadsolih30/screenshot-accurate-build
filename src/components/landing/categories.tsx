import { useState } from "react";
import { ArrowUpRight, Check, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useText, contactHref, telegramHref } from "./context";
import { Reveal } from "./motion";
import { ProductArt } from "./product-art";
const products = [
  {
    uz: "Quvurlar",
    ru: "Трубы",
    sub: "PPR · PVC · Metall-plastik · Mis",
    desc: "Sovuq va issiq suv, isitish hamda kanalizatsiya uchun turli diametrdagi mustahkam quvurlar.",
    descRu: "Прочные трубы разных диаметров для холодной и горячей воды, отопления и канализации.",
    brands: "VALTEC, Ekoplastik, AKFA",
  },
  {
    uz: "Fitinglar va ulagichlar",
    ru: "Фитинги и соединения",
    sub: "Muftalar · Tirsaklar · Adapterlar",
    desc: "Har bir ulanish uchun mos yechim: muftalar, tirsaklar, troyniklar va rezbali adapterlar.",
    descRu: "Муфты, уголки, тройники и резьбовые адаптеры для надёжного соединения.",
    brands: "VALTEC, General Fittings",
  },
  {
    uz: "Kranlar va aralashtirgichlar",
    ru: "Краны и смесители",
    sub: "Oshxona · Hammom · Dush",
    desc: "Oshxona, rakovina va dush uchun zamonaviy, suvni tejaydigan aralashtirgichlar.",
    descRu: "Современные водосберегающие смесители для кухни, умывальника и душа.",
    brands: "GROHE, hansgrohe, LEDEME",
  },
  {
    uz: "Unitaz va rakovinalar",
    ru: "Унитазы и раковины",
    sub: "Keramika · Osma · Ixcham",
    desc: "Har qanday hammom uchun osma va polga o‘rnatiladigan unitazlar, chiroyli keramik rakovinalar.",
    descRu: "Подвесные и напольные унитазы, керамические раковины для любой ванной.",
    brands: "Cersanit, VitrA, Roca",
  },
  {
    uz: "Vannalar va dush kabinalar",
    ru: "Ванны и душевые",
    sub: "Akril · Shisha · Dush tizimlari",
    desc: "Qulay akril vannalar, mustahkam shisha dush to‘siqlari va to‘liq dush tizimlari.",
    descRu: "Удобные акриловые ванны, стеклянные перегородки и душевые системы.",
    brands: "Ravak, Cersanit, Triton",
  },
  {
    uz: "Radiatorlar va qozonlar",
    ru: "Радиаторы и котлы",
    sub: "Isitish · Bimetall · Alyuminiy",
    desc: "Uyingizni issiq tutish uchun bimetall va alyuminiy radiatorlar, samarali isitish qozonlari.",
    descRu: "Биметаллические и алюминиевые радиаторы, эффективные отопительные котлы.",
    brands: "Royal Thermo, BAXI, Artel",
  },
  {
    uz: "Nasoslar va suv filtrlari",
    ru: "Насосы и фильтры",
    sub: "Toza suv · Barqaror bosim",
    desc: "Barqaror suv bosimi uchun nasoslar va ichimlik suvini tozalash uchun filtr tizimlari.",
    descRu: "Насосы для стабильного давления и фильтры для очистки питьевой воды.",
    brands: "Grundfos, Wilo, Aquaphor",
  },
  {
    uz: "Kanalizatsiya tizimlari",
    ru: "Канализационные системы",
    sub: "Quvurlar · Sifonlar · Drenaj",
    desc: "Ichki va tashqi kanalizatsiya uchun quvurlar, sifonlar va ishonchli drenaj yechimlari.",
    descRu: "Трубы, сифоны и дренажные решения для внутренней и наружной канализации.",
    brands: "Ostendorf, AKFA, Alca",
  },
  {
    uz: "Santexnika asboblari",
    ru: "Инструменты",
    sub: "Kalitlar · Payvandlash · Jihozlar",
    desc: "Ustalar uchun quvur kalitlari, kesgichlar, PPR payvandlash apparatlari va montaj jihozlari.",
    descRu: "Трубные ключи, резаки, аппараты для сварки PPR и монтажные принадлежности.",
    brands: "INGCO, TOTAL, Bosch",
  },
];
export function Categories() {
  const t = useText();
  const [selected, setSelected] = useState<number | null>(null);
  const item = selected === null ? null : products[selected];
  return (
    <section className="section light-section" id="mahsulotlar">
      <div className="shell">
        <Reveal>
          <div className="section-head">
            <div>
              <div className="section-kicker">{t("MAHSULOTLARIMIZ", "НАШИ ТОВАРЫ")}</div>
              <h2 className="section-title">
                {t("Har bir ehtiyojga —", "Для любой задачи —")}
                <br />
                {t("to‘g‘ri yechim.", "правильное решение.")}
              </h2>
            </div>
            <p className="section-desc text-xs max-w-sm">
              {t(
                "Ta’mir, qurilish yoki yangilash. Sifatli santexnika mahsulotlarini bir joydan toping.",
                "Ремонт, строительство или обновление. Найдите качественную сантехнику в одном месте.",
              )}
            </p>
          </div>
        </Reveal>
        <div className="product-grid">
          {products.map((p, i) => (
            <Reveal key={p.uz} kind={i % 3 === 0 ? "left" : i % 3 === 2 ? "right" : "scale"}>
              <Button variant="ghost" className="product-card" onClick={() => setSelected(i)}>
                <div className="w-full">
                  <div className="product-image">
                    <span className="product-index">0{i + 1}</span>
                    <ProductArt type={i} />
                  </div>
                  <div className="product-copy">
                    <h3>{t(p.uz, p.ru)}</h3>
                    <p>{p.sub}</p>
                    <ArrowUpRight className="product-arrow" />
                  </div>
                </div>
              </Button>
            </Reveal>
          ))}
        </div>
        <p className="text-xs text-paper-muted mt-7 text-center">
          {t(
            "Narxlar brend, o‘lcham va modelga qarab farqlanadi. Aniq narx va mavjudlikni so‘rang.",
            "Цены зависят от бренда, размера и модели. Уточните стоимость и наличие.",
          )}
        </p>
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-w-lg w-[calc(100%-32px)] rounded-lg">
          {item && selected !== null && (
            <>
              <div className="product-dialog-graphic">
                <ProductArt type={selected} />
              </div>
              <DialogTitle>{t(item.uz, item.ru)}</DialogTitle>
              <DialogDescription>{t(item.desc, item.descRu)}</DialogDescription>
              <div className="text-sm">
                <p className="text-aqua mb-2">{t("Mashhur brendlar", "Популярные бренды")}</p>
                <p>{item.brands}</p>
              </div>
              <p className="text-xs text-muted-foreground">
                {t(
                  "Brend va mahsulot mavjudligini maslahatchimizdan aniqlashtiring.",
                  "Уточните наличие брендов и товаров у консультанта.",
                )}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="cta">
                  <a href={contactHref()} onClick={() => setSelected(null)}>
                    <Phone />
                    {t("Narxini so‘rash", "Узнать цену")}
                  </a>
                </Button>
                <Button asChild variant="outline" className="cta">
                  <a href={telegramHref()} onClick={() => setSelected(null)}>
                    <Send />
                    Telegram
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
