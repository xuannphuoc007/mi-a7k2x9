"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "vi";
export type L<T = string> = { vi: T; en: T };
type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const I18n = createContext<Ctx>({ lang: "vi", setLang: () => {} });
const KEY = "trump-story-lang";

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setL] = useState<Lang>("vi");
  useEffect(() => {
    try {
      const q = new URLSearchParams(location.search).get("lang");
      const s = (q || localStorage.getItem(KEY) || localStorage.getItem("catalog-lang")) as Lang | null;
      if (s === "en" || s === "vi") setL(s);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "vi" ? "Donald Trump & Crypto — Nhà cái luôn thắng" : "Donald Trump & Crypto — The House Always Wins";
  }, [lang]);
  const setLang = (l: Lang) => {
    setL(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {}
  };
  return <I18n.Provider value={{ lang, setLang }}>{children}</I18n.Provider>;
}
export const useI18n = () => useContext(I18n);
