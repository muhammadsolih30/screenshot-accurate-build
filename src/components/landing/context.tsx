import { createContext, useContext, type ReactNode } from "react";
export type Language = "uz" | "ru";
const LanguageContext = createContext<Language>("uz");
export function LanguageProvider({
  language,
  children,
}: {
  language: Language;
  children: ReactNode;
}) {
  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}
export function useText() {
  const language = useContext(LanguageContext);
  return (uz: string, ru: string) => (language === "uz" ? uz : ru);
}
export const shop = {
  name: "Aliy",
  phone: "",
  telegram: "",
  instagram: "",
  address: "",
  hours: "Du–Sha 08:00–19:00",
};
export const contactHref = () => (shop.phone ? `tel:${shop.phone.replace(/\s/g, "")}` : "#aloqa");
export const telegramHref = () =>
  shop.telegram ? `https://t.me/${shop.telegram.replace("@", "")}` : "#aloqa";
