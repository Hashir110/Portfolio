"use client";

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import {
  Language,
  languages,
  translations,
  DEFAULT_EXPERIENCE_YEARS,
  applyExperienceYears,
  getExperienceYears,
} from "@/lib/translations";

type SiteContextValue = {
  isDarkMode: boolean;
  toggleTheme: () => void;
  lang: Language;
  changeLanguage: (newLang: Language) => void;
  currentLangObj: (typeof languages)[number];
  experienceYears: number;
  t: (typeof translations)["en"];
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const [experienceYears, setExperienceYears] = useState<number>(DEFAULT_EXPERIENCE_YEARS);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const savedLang = localStorage.getItem("lang") as Language | null;

    // Light is the default; dark only when the visitor chose it.
    if (savedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }

    if (savedLang && translations[savedLang]) {
      setLang(savedLang);
    }

    let timer: number | undefined;
    const syncExperienceYears = () => {
      setExperienceYears(getExperienceYears());

      const now = new Date();
      const nextNewYear = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 1);
      const msUntilNewYear = nextNewYear.getTime() - now.getTime();
      const MAX_TIMEOUT_MS = 2_147_483_647;
      if (msUntilNewYear > 0 && msUntilNewYear <= MAX_TIMEOUT_MS) {
        timer = window.setTimeout(syncExperienceYears, msUntilNewYear);
      }
    };

    syncExperienceYears();
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  // Keep <html lang/dir> in step with the chosen language so RTL (ar, ur) and
  // screen readers work; the rtl: Tailwind variants depend on this.
  useEffect(() => {
    const info = languages.find((l) => l.code === lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = info?.dir ?? "ltr";
  }, [lang]);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const changeLanguage = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem("lang", newLang);
  };

  const t = useMemo(
    () => applyExperienceYears(translations[lang] || translations.en, experienceYears, lang),
    [lang, experienceYears]
  );
  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  return (
    <SiteContext.Provider
      value={{ isDarkMode, toggleTheme, lang, changeLanguage, currentLangObj, experienceYears, t }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function SiteContainer({ children }: { children: ReactNode }) {
  const { isDarkMode } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);

  return (
    <div
      className={`min-h-screen ${themeStyles.background} ${themeStyles.text} transition-colors duration-300 relative`}
    >
      {children}
    </div>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}

export function useThemeStyles(isDarkMode: boolean) {
  return {
    background: isDarkMode ? "bg-[#0a0a0b]" : "bg-[#fafaf7]",
    text: isDarkMode ? "text-[#f4f4f5]" : "text-[#14141a]",
    card: isDarkMode
      ? "bg-[#131316] border-[#26262c] hover:border-indigo-400/40"
      : "bg-white border-[#e6e6df] shadow-sm hover:border-indigo-300",
    testimonialBg: isDarkMode
      ? "bg-[#131316] border border-[#26262c] hover:border-indigo-400/40"
      : "bg-white border border-[#e6e6df] shadow-sm hover:border-indigo-300",
    techCardBg: isDarkMode
      ? "bg-[#131316] border border-[#26262c]"
      : "bg-white border border-[#e6e6df] shadow-sm",
    muted: isDarkMode ? "text-neutral-400" : "text-neutral-600",
    border: isDarkMode ? "border-[#26262c]" : "border-[#e6e6df]",
    header: isDarkMode ? "bg-[#0a0a0b]/80 border-[#26262c]" : "bg-[#fafaf7]/80 border-[#e6e6df]",
  };
}
