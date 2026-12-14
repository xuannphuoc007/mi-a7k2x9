"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "vi";
type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const I18n = createContext<Ctx>({ lang: "vi", setLang: () => {} });
const KEY = "mtgox-lang";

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
    document.title = lang === "vi" ? "Vụ sụp đổ Mt. Gox — Sổ ghi vẫn đầy, két đã trống" : "The Mt. Gox Collapse — The book said full, the vault was empty";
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
export const fmtNum = (n: number, dec: number, lang: Lang) =>
  n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
