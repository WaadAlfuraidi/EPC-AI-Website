"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Lang = "ar" | "en";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; L: (en: string, ar: string) => string; dir: "rtl" | "ltr"; num: (n: number, d?: number) => string };
const C = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  useEffect(() => {
    try { const s = localStorage.getItem("epc-lang"); if (s === "en" || s === "ar") setLangState(s); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const setLang = useCallback((l: Lang) => { setLangState(l); try { localStorage.setItem("epc-lang", l); } catch {} }, []);
  const value = useMemo<Ctx>(() => ({
    lang, setLang, dir: lang === "ar" ? "rtl" : "ltr",
    L: (en, ar) => (lang === "ar" ? ar : en),
    // Latin digits in both languages so values match the report exactly
    num: (n, d = 2) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }),
  }), [lang, setLang]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export function useI18n() { const c = useContext(C); if (!c) throw new Error("I18nProvider missing"); return c; }
