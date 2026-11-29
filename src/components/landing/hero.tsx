import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Droplet,
  Menu,
  Phone,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/faucet-hero.webp.asset.json";
import { useText, shop, contactHref, telegramHref, type Language } from "./context";
import { Counter } from "./motion";
export function Brand() {
  return (
    <a href="#bosh" className="brand" aria-label="Aliy — bosh sahifa">
      <span className="brand-mark">
        <svg width="36" height="40" viewBox="0 0 36 40" fill="none" aria-hidden="true">
          <path
            d="M18 2C14 9 4 17 4 25a14 14 0 0 0 28 0C32 17 22 9 18 2Z"
            stroke="currentColor"
            strokeWidth="2.3"
          />
          <path
            d="m12 28 6-13 6 13M14 24h8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span>
        <span className="brand-name">
          {shop.name}
          <span className="text-aqua">.</span>
        </span>
        <div className="brand-sub">SANTEXNIKA</div>
      </span>
    </a>
  );
}
export function Header({
  language,
  setLanguage,
}: {
  language: Language;
  setLanguage: (language: Language) => void;
}) {
  const t = useText();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["biz-haqimizda", t("Biz haqimizda", "О нас")],
    ["mahsulotlar", t("Mahsulotlar", "Категории")],
    ["xizmatlar", t("Xizmatlar", "Услуги")],
    ["afzalliklar", t("Nega biz?", "Почему мы?")],
    ["aloqa", t("Aloqa", "Контакты")],
  ];
  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="shell header-inner">
          <Brand />
          <nav className="header-nav" aria-label={t("Asosiy menyu", "Главное меню")}>
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <div className="flex items-center gap-1">
              <Button
                className={`lang-btn ${language === "uz" ? "active" : ""}`}
                variant="ghost"
                onClick={() => setLanguage("uz")}
                aria-pressed={language === "uz"}
              >
                UZ
              </Button>
              <span className="text-muted-foreground text-[10px]">/</span>
              <Button
                className={`lang-btn ${language === "ru" ? "active" : ""}`}
                variant="ghost"
                onClick={() => setLanguage("ru")}
                aria-pressed={language === "ru"}
              >
                RU
              </Button>
            </div>
            <Button asChild className="cta header-call shine-button">
              <a href={contactHref()}>
                <Phone />
                {t("Qo‘ng‘iroq qilish", "Позвонить")}
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu-button"
              aria-label={
                menu ? t("Menyuni yopish", "Закрыть меню") : t("Menyuni ochish", "Открыть меню")
              }
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.nav
            className="mobile-nav"
            initial={{ clipPath: "circle(0% at 95% 0%)" }}
            animate={{ clipPath: "circle(150% at 95% 0%)" }}
            exit={{ clipPath: "circle(0% at 95% 0%)" }}
            aria-label={t("Mobil menyu", "Мобильное меню")}
          >
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                {label}
                <ArrowUpRight className="inline ml-4 text-aqua" />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
export function ContactButtons() {
  const t = useText();
  return (
    <div className="hero-buttons">
      <Button asChild className="cta cta-primary shine-button">
        <a href={contactHref()}>
          <Phone />
          {t("Qo‘ng‘iroq qilish", "Позвонить")}
          <ArrowUpRight />
        </a>
      </Button>
      <Button asChild variant="outline" className="cta cta-outline">
        <a href={telegramHref()}>
          <Send />
          {t("Telegram orqali yozish", "Написать в Telegram")}
        </a>
      </Button>
    </div>
  );
}
export function Hero() {
  const t = useText();
  const reduced = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 70, damping: 25 });
  const y = useSpring(pointerY, { stiffness: 70, damping: 25 });
  const wordLine = (line: string, delay: number) => line.split(' ').map((word, index) => <motion.span key={`${line}-${index}`} className="hero-word" initial={reduced ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : delay + index * .1, duration: .65 }}>{word}</motion.span>);
  return (
    <section id="bosh" className="hero" onMouseMove={(event) => { if(reduced) return; const bounds = event.currentTarget.getBoundingClientRect(); pointerX.set((event.clientX / bounds.width - .5) * 12); pointerY.set(((event.clientY - bounds.top) / bounds.height - .5) * 10); }} onMouseLeave={() => {pointerX.set(0);pointerY.set(0)}}>
      <motion.div className="hero-photo-layer" style={{ x, y }}>
      <img
        className="hero-photo"
        src={hero.url}
        alt={t("Xrom aralashtirgich va tiniq suv oqimi", "Хромированный смеситель с чистой водой")}
        fetchPriority="high"
      />
      </motion.div>
      <div className="hero-shade" />
      <div className="hero-water-ripples" aria-hidden="true"><i/><i/><i/></div>
      <div className="shell hero-content">
        <div className="hero-eyebrow">
          <span className="status-dot" />
          <span className="hero-brand">ALIY SANTEXNIKA</span><span className="eyebrow-divider"/>
          {t("UYINGIZ UCHUN ISHONCHLI YECHIMLAR", "НАДЁЖНЫЕ РЕШЕНИЯ ДЛЯ ВАШЕГО ДОМА")}
        </div>
        <h1>
          {wordLine(t("Santexnika —", "Сантехника —"), .5)}
          <br />
          {wordLine(t("sifat, ishonch va", "качество, доверие и"), .75)}
          <br />
          <span className="highlight">{wordLine(t("hamyonbop narx.", "доступная цена."), 1.05)}</span>
        </h1>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
        >
          <p className="hero-sub">
            {t(
              "Kichik ta’mirdan katta loyihagacha — kerakli mahsulot, to‘g‘ri maslahat va ishonchli xizmat. Barchasi bir joyda.",
              "От небольшого ремонта до большого проекта — нужные товары, профессиональные советы и надёжный сервис. Всё в одном месте.",
            )}
          </p>
          <ContactButtons />
          <div className="hero-trust">
            <ShieldCheck size={16} />
            <span>{t("Sifatli mahsulotlar", "Качественные товары")}</span>
            <span>·</span>
            <span>{t("Bepul maslahat", "Бесплатная консультация")}</span>
            <span>·</span>
            <span>{t("Halol narxlar", "Честные цены")}</span>
          </div>
        </motion.div>
      </div>
      <motion.div
        className="hero-note glass"
        initial={reduced ? false : { opacity: 0, x: 15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.7 }}
      >
        <ShieldCheck size={25} />
        <div>
          <strong>{t("Sifat — har bir detalda", "Качество в каждой детали")}</strong>
          <span className="text-muted-foreground">
            {t("Ishonchli brendlar. Ishonchli tanlov.", "Надёжные бренды. Надёжный выбор.")}
          </span>
        </div>
      </motion.div>
      <div className="hero-bottom">
        <div className="shell relative">
          <div className="hero-stats">
            {[
              [10, t("yil tajriba", "лет опыта")],
              [5000, t("mijoz ishonchi", "довольных клиентов")],
              [2000, t("turdagi mahsulot", "наименований")],
              [100, t("sifat kafolati", "гарантия качества")],
            ].map(([v, label], i) => (
              <div className="stat" key={label}>
                <div className="stat-number">
                  <Counter value={Number(v)} suffix={i === 3 ? "%" : "+"} />
                </div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
          <a href="#biz-haqimizda" className="hero-scroll">
            <Droplet size={20} className="text-aqua water-drop" />
            {t("PASTGA AYLANTIRING", "ЛИСТАЙТЕ ВНИЗ")}
            <ArrowDown size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
export function FloatingActions() {
  const t = useText();
  return (
    <div className="floating-actions">
      <Button asChild size="icon" variant="secondary">
        <a
          href={telegramHref()}
          title={t("Telegram orqali yozish", "Написать в Telegram")}
          aria-label={t("Telegram orqali yozish", "Написать в Telegram")}
        >
          <Send />
        </a>
      </Button>
      <Button asChild size="icon">
        <a
          href={contactHref()}
          title={t("Qo‘ng‘iroq qilish", "Позвонить")}
          aria-label={t("Qo‘ng‘iroq qilish", "Позвонить")}
        >
          <Phone />
        </a>
      </Button>
    </div>
  );
}
