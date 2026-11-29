import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Droplet,
  Instagram,
  LoaderCircle,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";
import { shop, useText, contactHref, telegramHref } from "./context";
import { Brand, ContactButtons } from "./hero";
import { Reveal } from "./motion";
export function Contact() {
  const t = useText();
  const submit = useServerFn(submitContact);
  const [error, setError] = useState("");
  const mutation = useMutation({ mutationFn: submit });
  const success = mutation.data?.success === true;
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      name: form.get("name"),
      phone: form.get("phone"),
      message: form.get("message"),
      website: form.get("website"),
    });
    if (!parsed.success) {
      setError(
        t(
          "Ism, telefon raqami va xabaringizni tekshiring.",
          "Проверьте имя, номер телефона и сообщение.",
        ),
      );
      return;
    }
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (result) => {
          if (!result.success)
            setError(
              result.reason === "rate_limit"
                ? t(
                    "Ko‘p xabar yuborildi. 10 daqiqadan so‘ng qayta urinib ko‘ring.",
                    "Слишком много сообщений. Попробуйте через 10 минут.",
                  )
                : t(
                    "Xabar yuborilmadi. Qayta urinib ko‘ring.",
                    "Сообщение не отправлено. Попробуйте ещё раз.",
                  ),
            );
        },
        onError: () =>
          setError(
            t(
              "Xabar yuborilmadi. Internet aloqasini tekshirib, qayta urinib ko‘ring.",
              "Сообщение не отправлено. Проверьте соединение и повторите.",
            ),
          ),
      },
    );
  };
  return (
    <>
      <section className="section contact-section" id="aloqa">
        <div className="shell">
          <div className="contact-grid">
            <Reveal kind="left">
              <div className="section-kicker">{t("ALOQADA BO‘LAYLIK", "БУДЕМ НА СВЯЗИ")}</div>
              <h2 className="section-title">
                {t("Yaxshi yechim", "Хорошее решение")}
                <br />
                {t("bir suhbatdan boshlanadi.", "начинается с разговора.")}
              </h2>
              <p className="section-desc text-sm">
                {t(
                  "Savolingizni yozing yoki bizga qo‘ng‘iroq qiling. Sizga mos yechimni birgalikda topamiz.",
                  "Напишите или позвоните. Вместе найдём подходящее решение.",
                )}
              </p>
              <div className="contact-items">
                <div className="contact-item">
                  <Phone />
                  <div>
                    <span>{t("Telefon", "Телефон")}</span>
                    {shop.phone ? (
                      <a href={contactHref()}>{shop.phone}</a>
                    ) : (
                      <strong>+998 XX XXX XX XX</strong>
                    )}
                  </div>
                </div>
                <div className="contact-item">
                  <Send />
                  <div>
                    <span>Telegram</span>
                    {shop.telegram ? (
                      <a href={telegramHref()}>{shop.telegram}</a>
                    ) : (
                      <strong>@username</strong>
                    )}
                  </div>
                </div>
                <div className="contact-item">
                  <Instagram />
                  <div>
                    <span>Instagram</span>
                    {shop.instagram ? (
                      <a href={`https://instagram.com/${shop.instagram.replace("@", "")}`}>
                        {shop.instagram}
                      </a>
                    ) : (
                      <strong>@username</strong>
                    )}
                  </div>
                </div>
                <div className="contact-item">
                  <MapPin />
                  <div>
                    <span>{t("Manzil", "Адрес")}</span>
                    {shop.address ||
                      t("[Do‘kon manzili], O‘zbekiston", "[Адрес магазина], Узбекистан")}
                  </div>
                </div>
                <div className="contact-item">
                  <Clock />
                  <div>
                    <span>{t("Ish vaqti", "Часы работы")}</span>
                    {t(shop.hours, "Пн–Сб 08:00–19:00")}
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal kind="right">
              {success ? (
                <div
                  className="glass p-10 h-full flex flex-col items-center justify-center text-center"
                  role="status"
                >
                  <svg width="85" height="110" viewBox="0 0 85 110" aria-hidden="true">
                    <defs>
                      <clipPath id="glass-shape">
                        <path d="M15 15h55l-7 80H22z" />
                      </clipPath>
                    </defs>
                    <path
                      d="M15 15h55l-7 80H22z"
                      fill="none"
                      stroke="var(--steel)"
                      strokeWidth="3"
                    />
                    <motion.rect
                      x="15"
                      y="25"
                      width="55"
                      height="70"
                      fill="var(--aqua)"
                      clipPath="url(#glass-shape)"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      style={{ transformOrigin: "bottom" }}
                      transition={{ duration: 1.2 }}
                    />
                  </svg>
                  <h3 className="text-xl font-display mt-5 mb-3">
                    {t("Xabaringiz qabul qilindi!", "Сообщение принято!")}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {t(
                      "Murojaatingiz saqlandi. Tez orada siz bilan bog‘lanamiz.",
                      "Ваше обращение сохранено. Мы свяжемся с вами.",
                    )}
                  </p>
                  <Button variant="outline" className="mt-6" onClick={() => mutation.reset()}>
                    {t("Yana xabar yozish", "Написать ещё")}
                  </Button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={onSubmit}>
                  <h3 className="text-xl font-display mb-1">
                    {t("Xabar qoldiring", "Оставьте сообщение")}
                  </h3>
                  <label htmlFor="contact-name">
                    {t("Ismingiz", "Ваше имя")}
                    <Input
                      id="contact-name"
                      name="name"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      placeholder={t("Ismingizni kiriting", "Введите имя")}
                    />
                  </label>
                  <label htmlFor="contact-phone">
                    {t("Telefon raqamingiz", "Номер телефона")}
                    <Input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      pattern="[+0-9 ()\-]{9,22}"
                      autoComplete="tel"
                      placeholder="+998 90 123 45 67"
                    />
                  </label>
                  <label htmlFor="contact-message">
                    {t("Xabaringiz", "Сообщение")}
                    <Textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={5}
                      maxLength={2000}
                      placeholder={t(
                        "Qaysi mahsulot yoki xizmat sizni qiziqtiradi?",
                        "Какой товар или услуга вас интересует?",
                      )}
                    />
                  </label>
                  <div hidden aria-hidden="true">
                    <input name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
                  </div>
                  {error && (
                    <p className="text-primary text-xs" role="alert">
                      {error}
                    </p>
                  )}
                  <Button className="cta shine-button" type="submit" disabled={mutation.isPending}>
                    {mutation.isPending ? <LoaderCircle className="animate-spin" /> : <Send />}
                    {mutation.isPending
                      ? t("Yuborilmoqda…", "Отправка…")
                      : t("Xabar yuborish", "Отправить сообщение")}
                    <ArrowUpRight />
                  </Button>
                  <p className="form-note">
                    {t(
                      "Yuborish orqali siz murojaatingiz bo‘yicha bog‘lanish uchun ma’lumotlaringizdan foydalanishga rozilik bildirasiz.",
                      "Отправляя сообщение, вы соглашаетесь на использование данных для ответа на ваше обращение.",
                    )}
                  </p>
                </form>
              )}
            </Reveal>
          </div>
          {shop.address && (
            <iframe
              className="map"
              title={t("Aliy do‘koni xaritada", "Магазин Aliy на карте")}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(shop.address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </div>
      </section>
      <section className="final-cta">
        <div className="shell">
          <Droplet size={28} className="text-aqua mx-auto mb-5" />
          <h2>
            {t("Bugun qo‘ng‘iroq qiling —", "Позвоните сегодня —")}
            <br />
            <span className="text-aqua">{t("maslahat bepul!", "консультация бесплатно!")}</span>
          </h2>
          <div className="flex justify-center">
            <ContactButtons />
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="shell footer-inner">
          <Brand />
          <p>© 2026 Aliy. {t("Barcha huquqlar himoyalangan.", "Все права защищены.")}</p>
          <a href="#bosh" className="text-xs text-muted-foreground flex gap-2 items-center">
            {t("Yuqoriga", "Наверх")}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </footer>
    </>
  );
}
