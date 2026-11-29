import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeftRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Droplets,
  Headphones,
  Lightbulb,
  PencilRuler,
  Phone,
  Settings,
  ShieldCheck,
  Snowflake,
  Star,
  Truck,
  Wallet,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import shopImage from "@/assets/shop.webp.asset.json";
import after from "@/assets/bathroom-after.webp.asset.json";
import before from "@/assets/bathroom-before.webp.asset.json";
import { useText } from "./context";
import { Reveal } from "./motion";
export function Brands() {
  const t = useText();
  return (
    <div className="brands-strip">
      <div className="marquee">
        {[0, 1].map((n) => (
          <div key={n} className="flex items-center gap-16" aria-hidden={n === 1}>
            <span className="brands-caption">{t("ISHONCHLI BRENDLAR", "НАДЁЖНЫЕ БРЕНДЫ")}</span>
            {["GROHE", "VALTEC", "hansgrohe", "AKFA", "Cersanit", "Grundfos"].map((b) => (
              <span className="brand-word" key={b}>
                {b}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
export function About() {
  const t = useText();
  return (
    <section className="section" id="biz-haqimizda">
      <div className="shell about-grid">
        <Reveal kind="left">
          <div className="section-kicker">{t("BIZ HAQIMIZDA", "О НАС")}</div>
          <h2 className="section-title">
            {t("Suv kabi zarur.", "Необходимо, как вода.")}
            <br />
            {t("Po‘lat kabi ishonchli.", "Надёжно, как сталь.")}
          </h2>
          <p className="section-desc">
            {t(
              "Aliy — uyingiz va loyihangiz uchun santexnika yechimlari. Biz shunchaki mahsulot sotmaymiz. Ehtiyojingizni tinglaymiz, mosini tanlaymiz va natija uchun mas’uliyat bilan yondashamiz.",
              "Aliy — сантехнические решения для вашего дома и проекта. Мы не просто продаём товары: слушаем, подбираем подходящее и ответственно относимся к результату.",
            )}
          </p>
          <div className="inline-checks">
            {[
              t(
                "Original mahsulotlar va ishonchli brendlar",
                "Оригинальные товары и надёжные бренды",
              ),
              t(
                "Tajribali mutaxassislarning bepul maslahati",
                "Бесплатная консультация специалистов",
              ),
              t("Kichik ta’mirdan katta qurilishgacha", "От небольшого ремонта до строительства"),
            ].map((s) => (
              <div key={s}>
                <Check />
                {s}
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal kind="scale">
          <div className="about-image">
            <img
              src={shopImage.url}
              alt={t(
                "Santexnika do‘konidagi quvurlar va kranlar namoyishi",
                "Витрина труб и смесителей в магазине сантехники",
              )}
              loading="lazy"
            />
            <div className="experience-label">
              <strong>10+</strong>
              <span>{t("yillik tajriba va ishonch", "лет опыта и доверия")}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
export function Services() {
  const t = useText();
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !ref.current || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 801px)", () => {
      const section = ref.current;
      const row = track.current;
      if (!section || !row) return;
      const context = gsap.context(() => {
        gsap.to(row, {
          x: () => -Math.max(0, row.scrollWidth - section.clientWidth + 112),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 90px",
            end: "+=1000",
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      }, section);
      return () => context.revert();
    });
    return () => mm.revert();
  }, [reduced]);
  const services = [
    {
      icon: Headphones,
      title: t("Maslahat", "Консультация"),
      desc: t(
        "Savolingizni tinglaymiz va eng maqbul yechimni tavsiya qilamiz.",
        "Выслушаем ваши вопросы и предложим оптимальное решение.",
      ),
    },
    {
      icon: BadgeCheck,
      title: t("Mahsulot tanlash", "Подбор товаров"),
      desc: t(
        "Budjet va loyihangizga mos mahsulotlarni birgalikda tanlaymiz.",
        "Подберём товары под ваш бюджет и проект.",
      ),
    },
    {
      icon: Truck,
      title: t("Yetkazib berish", "Доставка"),
      desc: t(
        "Buyurtmangizni kelishilgan manzil va vaqtda yetkazamiz.",
        "Доставим ваш заказ в согласованное время и место.",
      ),
    },
    {
      icon: Wrench,
      title: t("Montaj xizmati", "Монтаж"),
      desc: t(
        "O‘rnatish ishlari uchun tajribali ustalar bilan bog‘laymiz.",
        "Поможем найти опытных мастеров для установки.",
      ),
    },
    {
      icon: Settings,
      title: t("Ta’mirlash", "Ремонт"),
      desc: t(
        "Nosozlikni aniqlash va kerakli ehtiyot qismlarni topishga yordam.",
        "Поможем определить неисправность и найти запчасти.",
      ),
    },
    {
      icon: PencilRuler,
      title: t("Loyihalash", "Проектирование"),
      desc: t(
        "Suv va isitish tizimingiz uchun puxta reja va to‘g‘ri hisob.",
        "Продуманный план и расчёт системы воды и отопления.",
      ),
    },
  ];
  return (
    <section className="section services-section" ref={ref} id="xizmatlar">
      <div className="shell">
        <div className="section-head">
          <div>
            <div className="section-kicker">{t("XIZMATLAR", "УСЛУГИ")}</div>
            <h2 className="section-title">
              {t("Mahsulotdan ham ko‘proq.", "Больше, чем просто товары.")}
            </h2>
          </div>
          <p className="section-desc text-xs">
            {t("Har bir bosqichda yoningizdamiz.", "Мы рядом на каждом этапе.")}
          </p>
        </div>
        <div className="overflow-x-auto md:overflow-visible">
          <div ref={track} className="services-track">
            {services.map((s, i) => (
              <div className="service-card glass" key={s.title}>
                <span className="service-number">0{i + 1}</span>
                <s.icon />
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function WhyUs() {
  const t = useText();
  const items = [
    {
      icon: ShieldCheck,
      title: t("Sifatga ishonch", "Уверенность в качестве"),
      desc: t(
        "Har bir mahsulot ortida ishonchli ishlab chiqaruvchi va bizning mas’uliyatimiz bor. Siz sifatni tanlaysiz, biz esa ishonchingizni qadrlaymiz.",
        "За каждым товаром — надёжный производитель и наша ответственность. Вы выбираете качество, мы ценим ваше доверие.",
      ),
    },
    {
      icon: Wallet,
      title: t("Halol narxlar", "Честные цены"),
      desc: t(
        "Har xil budjet uchun maqbul tanlov. Yashirin xarajatlarsiz.",
        "Выбор под любой бюджет. Без скрытых расходов.",
      ),
    },
    {
      icon: Headphones,
      title: t("Bepul maslahat", "Бесплатный совет"),
      desc: t(
        "Keraksiz xarajat emas, sizga kerakli yechim.",
        "Нужное решение вместо лишних расходов.",
      ),
    },
  ];
  return (
    <section className="section" id="afzalliklar">
      <div className="shell">
        <Reveal>
          <div className="section-kicker">{t("NEGA ALIY?", "ПОЧЕМУ ALIY?")}</div>
          <h2 className="section-title">
            {t("Ishonch detaldan boshlanadi.", "Доверие начинается с деталей.")}
          </h2>
        </Reveal>
        <div className="bento-grid mt-10">
          {items.map((s, i) => (
            <Reveal
              key={s.title}
              kind="scale"
              className={`bento glass ${i === 0 ? "col-span-2" : ""}`}
            >
              <s.icon />
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Process() {
  const t = useText();
  const steps = [
    [
      t("Aloqa", "Связь"),
      t("Qo‘ng‘iroq qiling yoki Telegram orqali yozing.", "Позвоните или напишите в Telegram."),
    ],
    [
      t("Maslahat", "Консультация"),
      t("Ehtiyoj va budjetingizni birgalikda aniqlaymiz.", "Определим ваши задачи и бюджет."),
    ],
    [
      t("Tanlov", "Выбор"),
      t("Sizga eng mos mahsulotlarni tavsiya qilamiz.", "Предложим подходящие товары."),
    ],
    [
      t("Yetkazib berish", "Доставка"),
      t("Olib keting yoki yetkazishni kelishib oling.", "Заберите сами или согласуйте доставку."),
    ],
    [
      t("Kafolat", "Гарантия"),
      t("Xariddan keyin ham aloqada qolamiz.", "Остаёмся на связи после покупки."),
    ],
  ];
  return (
    <section className="section pt-0">
      <div className="shell">
        <Reveal>
          <div className="section-kicker">{t("QANDAY ISHLAYMIZ", "КАК МЫ РАБОТАЕМ")}</div>
          <h2 className="section-title">
            {t("Besh qadam. Bir yaxshi natija.", "Пять шагов. Отличный результат.")}
          </h2>
        </Reveal>
        <div className="process-grid">
          {steps.map(([name, desc], i) => (
            <Reveal className="step" key={name} kind={i % 2 ? "scale" : "up"}>
              <div className="step-dot">0{i + 1}</div>
              <h3>{name}</h3>
              <p>{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export function BeforeAfter() {
  const t = useText();
  const [split, setSplit] = useState(50);
  return (
    <section className="section light-section" id="natijalar">
      <div className="shell">
        <Reveal>
          <div className="section-head">
            <div>
              <div className="section-kicker">
                {t("O‘ZGARISHNI HIS QILING", "ПОЧУВСТВУЙТЕ ПЕРЕМЕНЫ")}
              </div>
              <h2 className="section-title">
                {t("Yangi hammom. Yangi kayfiyat.", "Новая ванная. Новое настроение.")}
              </h2>
            </div>
            <p className="section-desc text-xs max-w-sm">
              {t(
                "To‘g‘ri tanlov katta o‘zgarish qiladi. Namunaviy ta’mirdan oldin va keyingi ko‘rinish.",
                "Правильный выбор меняет всё. Пример ванной до и после ремонта.",
              )}
            </p>
          </div>
        </Reveal>
        <Reveal kind="scale">
          <div className="comparison" style={{ "--split": `${split}%` } as CSSProperties}>
            <img
              src={after.url}
              alt={t(
                "Ta’mirdan keyingi zamonaviy hammom namunasi",
                "Пример современной ванной после ремонта",
              )}
              loading="lazy"
            />
            <div className="before-layer">
              <img
                src={before.url}
                alt={t("Ta’mirdan oldingi eski hammom namunasi", "Пример ванной до ремонта")}
                loading="lazy"
              />
            </div>
            <div className="comparison-divider" />
            <div className="comparison-handle">
              <ArrowLeftRight size={21} />
            </div>
            <span className="compare-label">{t("OLDIN", "ДО")}</span>
            <span className="compare-label after">{t("KEYIN", "ПОСЛЕ")}</span>
            <input
              type="range"
              min="0"
              max="100"
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              aria-label={t("Oldin va keyin taqqoslash", "Сравнение до и после")}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
export function Tips() {
  const t = useText();
  const tips = [
    {
      icon: Droplets,
      title: t("Quvur turini qanday tanlash kerak?", "Как выбрать трубы?"),
      intro: t("Har bir tizim uchun o‘ziga mos quvur bor.", "Каждой системе — подходящая труба."),
      text: t(
        "Issiq suv uchun haroratga chidamli PPR yoki metall-plastik, kanalizatsiya uchun PVC tanlanadi. Diametr, ish bosimi va ishlab chiqaruvchi tavsiyasini tekshiring. Yakuniy tanlovni usta bilan kelishib oling.",
        "Для горячей воды выбирают термостойкий PPR или металлопластик, для канализации — PVC. Проверьте диаметр, давление и рекомендации производителя. Согласуйте выбор с мастером.",
      ),
    },
    {
      icon: Wrench,
      title: t("Kranni o‘zingiz almashtirish", "Как заменить смеситель"),
      intro: t("Ishni boshlashdan oldin suvni yoping.", "Перед началом перекройте воду."),
      text: t(
        "Suvni yoping va quvurdagi bosimni tushiring. Eski kranni yechib, ulanishlarni tozalang. Yangi kranni yo‘riqnomaga muvofiq o‘rnating, so‘ng suvni sekin ochib sizishni tekshiring. Shubha tug‘ilsa, ustaga murojaat qiling.",
        "Перекройте воду и сбросьте давление. Снимите старый смеситель, очистите соединения. Установите новый по инструкции и проверьте герметичность. Если сомневаетесь, вызовите мастера.",
      ),
    },
    {
      icon: Snowflake,
      title: t("Quvurlarni muzlashdan saqlash", "Как защитить трубы от мороза"),
      intro: t("Qishga tayyorgarlik hozirdan boshlanadi.", "Подготовка к зиме начинается заранее."),
      text: t(
        "Tashqarida va isitilmaydigan xonalardagi quvurlarni issiqlik izolyatsiyasi bilan qoplang. Ishlatilmaydigan tizimdagi suvni bo‘shating. Muzlagan quvurni ochiq olov bilan isitish xavfli — mutaxassisga murojaat qiling.",
        "Утеплите трубы снаружи и в неотапливаемых помещениях. Слейте воду из неиспользуемых систем. Нельзя греть замёрзшие трубы открытым огнём — обратитесь к специалисту.",
      ),
    },
  ];
  return (
    <section className="section">
      <div className="shell">
        <Reveal>
          <div className="section-kicker">{t("FOYDALI MASLAHATLAR", "ПОЛЕЗНЫЕ СОВЕТЫ")}</div>
          <h2 className="section-title">
            {t("Bilim ham — yaxshi sarmoya.", "Знания — тоже инвестиция.")}
          </h2>
        </Reveal>
        <div className="tips-grid mt-10">
          {tips.map((tip, i) => (
            <Reveal className="tip glass" key={tip.title} kind={i === 1 ? "scale" : "up"}>
              <tip.icon />
              <h3>{tip.title}</h3>
              <p>{tip.intro}</p>
              <Accordion type="single" collapsible>
                <AccordionItem value="tip" className="border-0">
                  <AccordionTrigger className="text-aqua text-xs">
                    {t("Batafsil o‘qish", "Читать далее")}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p>{tip.text}</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Testimonials() {
  const t = useText();
  const ref = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<{ x: number; left: number } | null>(null);
  const reviews = [
    {
      name: "Azizbek M.",
      role: t("Uy ta’miri", "Ремонт дома"),
      text: t(
        "Kerakli mahsulotlarni bir joydan topdim. Qaysi quvur olishni bilmagandim, maslahatchi hammasini tushuntirib berdi.",
        "Нашёл нужные товары в одном месте. Не знал, какие трубы выбрать — консультант всё объяснил.",
      ),
    },
    {
      name: "Dilshod R.",
      role: t("Santexnika ustasi", "Сантехник"),
      text: t(
        "Usta uchun eng muhimi — sifat va mavjudlik. Bu yerda tanlov yaxshi, kerakli detallarni topish oson.",
        "Мастеру важны качество и наличие. Здесь хороший выбор, нужные детали легко найти.",
      ),
    },
    {
      name: "Madina K.",
      role: t("Hammom yangilash", "Обновление ванной"),
      text: t(
        "Hammomimiz uchun aralashtirgich va rakovina tanladik. Chiroyli, sifatli va budjetimizga mos bo‘ldi.",
        "Выбрали смеситель и раковину для ванной. Красиво, качественно и в рамках бюджета.",
      ),
    },
    {
      name: "Javohir S.",
      role: t("Qurilish loyihasi", "Строительный проект"),
      text: t(
        "Loyihamiz uchun mahsulot tanlashda yordam berishdi. Maslahatlari aniq va tushunarli.",
        "Помогли подобрать товары для проекта. Понятные и полезные советы.",
      ),
    },
  ];
  return (
    <section className="section pt-0">
      <div className="shell">
        <div className="section-head">
          <div>
            <div className="section-kicker">{t("MIJOZLAR FIKRI", "ОТЗЫВЫ КЛИЕНТОВ")}</div>
            <h2 className="section-title">
              {t("Ishonch — eng yaxshi tavsiya.", "Доверие — лучшая рекомендация.")}
            </h2>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label={t("Oldingi fikr", "Предыдущий отзыв")}
              onClick={() => ref.current?.scrollBy({ left: -370, behavior: "smooth" })}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={t("Keyingi fikr", "Следующий отзыв")}
              onClick={() => ref.current?.scrollBy({ left: 370, behavior: "smooth" })}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
        <div
          className="testimonials-row"
          ref={ref}
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && ref.current) {
              setDrag({ x: e.clientX, left: ref.current.scrollLeft });
              e.currentTarget.setPointerCapture(e.pointerId);
            }
          }}
          onPointerMove={(e) => {
            if (drag && ref.current) ref.current.scrollLeft = drag.left - (e.clientX - drag.x);
          }}
          onPointerUp={() => setDrag(null)}
        >
          {reviews.map((r, i) => (
            <article className="testimonial glass" key={r.name}>
              <div className="stars" aria-label={t("5 yulduz", "5 звёзд")}>
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star key={n} />
                ))}
              </div>
              <blockquote>“{r.text}”</blockquote>
              <div className="reviewer">
                <div className="avatar">
                  {r.name.slice(0, 1)}
                  {r.name.split(" ")[1]}
                </div>
                <div>
                  <strong>{r.name}</strong>
                  <p>{r.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="form-note">
          {t(
            "Namuna fikrlar. Tasdiqlangan mijoz sharhlari bilan yangilanadi.",
            "Примеры отзывов. Будут заменены подтверждёнными отзывами клиентов.",
          )}
        </p>
      </div>
    </section>
  );
}
export function FAQ() {
  const t = useText();
  const faqs = [
    [
      t("Mahsulotlarga kafolat bormi?", "Есть ли гарантия?"),
      t(
        "Kafolat shartlari mahsulot va ishlab chiqaruvchiga bog‘liq. Xarid oldidan muddat va shartlarni maslahatchimiz bilan aniqlashtiring.",
        "Условия гарантии зависят от товара и производителя. Уточните срок и условия перед покупкой.",
      ),
    ],
    [
      t("Yetkazib berish xizmati qanday ishlaydi?", "Как работает доставка?"),
      t(
        "Manzil, muddat va yetkazib berish narxi buyurtma hajmiga qarab alohida kelishiladi. Biz bilan bog‘lanib, tafsilotlarni so‘rang.",
        "Адрес, сроки и стоимость согласуются отдельно в зависимости от объёма заказа.",
      ),
    ],
    [
      t("Narxlarni qayerdan bilsam bo‘ladi?", "Как узнать цены?"),
      t(
        "Narxlar model, brend va o‘lchamga qarab farq qiladi. Telefon yoki Telegram orqali mahsulot nomini yuboring — aniq narx va mavjudlikni aytamiz.",
        "Цены зависят от модели, бренда и размера. Отправьте название товара по телефону или в Telegram — уточним цену и наличие.",
      ),
    ],
    [
      t("Mahsulot tanlashda yordam berasizmi?", "Поможете с выбором?"),
      t(
        "Albatta. Loyihangiz, o‘lchamlar va budjet haqida ayting. Mutaxassisimiz mos variantlarni tavsiya qiladi. Maslahat bepul.",
        "Конечно. Расскажите о проекте, размерах и бюджете. Наш специалист бесплатно предложит варианты.",
      ),
    ],
    [
      t("Montaj xizmati ham bormi?", "Можно заказать монтаж?"),
      t(
        "O‘rnatish uchun ustalar bilan bog‘lanishga yordam beramiz. Ish hajmi, narxi va muddatlari usta bilan alohida kelishiladi.",
        "Поможем связаться с мастерами. Объём, стоимость и сроки работ согласуются отдельно.",
      ),
    ],
  ];
  return (
    <section className="section" id="savollar">
      <div className="shell faq-grid">
        <Reveal kind="left">
          <div className="section-kicker">{t("SAVOL-JAVOB", "ВОПРОСЫ И ОТВЕТЫ")}</div>
          <h2 className="section-title">
            {t("Savolingiz bormi?", "Есть вопросы?")}
            <br />
            <span className="text-aqua">{t("Javobimiz tayyor.", "Мы ответим.")}</span>
          </h2>
          <p className="section-desc text-sm">
            {t(
              "Yana savollar qoldimi? Biz bilan bog‘laning — yordam berishdan mamnunmiz.",
              "Остались вопросы? Свяжитесь с нами — будем рады помочь.",
            )}
          </p>
        </Reveal>
        <Reveal kind="right">
          <Accordion type="single" collapsible>
            {faqs.map(([q, a], i) => (
              <AccordionItem key={q} value={`faq-${i}`}>
                <AccordionTrigger>{q}</AccordionTrigger>
                <AccordionContent>
                  <p>{a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
