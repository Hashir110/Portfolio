"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll } from "framer-motion";
import {
  ChevronDown,
  CheckCircle,
  Download,
  ArrowRight,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import { languages } from "@/lib/translations";
import { useSite, useThemeStyles } from "@/context/site-context";

const RESUME_HREF = "/Muhammad-Hashir-Resume.pdf";

export function SiteHeader() {
  const { isDarkMode, toggleTheme, lang, changeLanguage, currentLangObj, t } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const [activeId, setActiveId] = useState("about");

  // `id` matches the section wrapper ids on the home page.
  const navItems = [
    { id: "about", name: t.nav.about },
    { id: "services", name: t.nav.services },
    { id: "projects", name: t.nav.work },
    { id: "experience", name: t.nav.experience },
    { id: "testimonials", name: t.nav.testimonials },
    { id: "skills", name: t.nav.skills },
    { id: "contact", name: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav link of the section in view (home page only).
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["about", "services", "projects", "experience", "testimonials", "skills", "contact"];
    const update = () => {
      const probe = window.scrollY + 160;
      let current = "about";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= probe) {
          current = id;
        }
      }
      setActiveId(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  const linkClass = (id: string) =>
    `px-3 py-2 text-sm font-medium whitespace-nowrap rounded-full transition-colors ${
      pathname === "/" && activeId === id
        ? isDarkMode
          ? "text-white bg-white/10"
          : "text-neutral-900 bg-neutral-900/5"
        : `${themeStyles.muted} hover:text-teal-700 dark:hover:text-teal-300`
    }`;

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 pointer-events-none">
      {/* Floating glass bar: page content scrolls underneath and stays visible through the blur */}
      <div
        className={`pointer-events-auto relative max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 gap-4 rounded-full border backdrop-blur-xl transition-all duration-300 ${
          isDarkMode
            ? `bg-[#0a0a0b]/60 border-white/10 ${scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.5)] bg-[#0a0a0b]/75" : ""}`
            : `bg-white/60 border-black/5 ${scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.08)] bg-white/80" : ""}`
        }`}
      >
        {/* Reading progress */}
        <motion.span
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className="absolute left-6 right-6 bottom-0 h-[2px] origin-left rtl:origin-right rounded-full bg-gradient-to-r from-teal-500 to-cyan-400"
        />
        <Link
          href="/"
          className="flex items-center gap-2.5 flex-shrink-0 hover:opacity-80 transition-opacity"
        >
          <img src="/logo.jpg" alt="Muhammad Hashir logo" className="h-8 w-auto object-contain rounded" />
          <span className="font-display text-xl whitespace-nowrap">Muhammad Hashir</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
          {navItems.map((item) => (
            <Link key={item.id} href={`/#${item.id}`} className={linkClass(item.id)}>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="relative">
            <button
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer hover:border-teal-400 ${
                isDarkMode ? "border-[#26262c] text-neutral-300" : "border-[#e6e6df] text-neutral-800 bg-white"
              }`}
              aria-label="Language selector"
              aria-expanded={isLangDropdownOpen}
            >
              <span>{currentLangObj.flag}</span>
              <span className="uppercase font-mono">{currentLangObj.code}</span>
              <ChevronDown className="w-3 h-3 text-neutral-400" />
            </button>

            {isLangDropdownOpen && (
              <div
                className={`absolute right-0 rtl:left-0 rtl:right-auto mt-2 w-40 rounded-xl ${themeStyles.card} border shadow-xl py-1.5 z-50`}
              >
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      changeLanguage(l.code);
                      setIsLangDropdownOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 text-left rtl:text-right text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                      lang === l.code
                        ? "text-teal-700 dark:text-teal-300 font-bold bg-teal-500/10"
                        : "hover:bg-neutral-500/10"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{l.flag}</span>
                      <span>{l.name}</span>
                    </span>
                    {lang === l.code && <CheckCircle className="w-3.5 h-3.5 text-teal-500" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href={RESUME_HREF}
            download
            className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold whitespace-nowrap transition-colors hover:border-teal-400 ${
              isDarkMode ? "border-[#26262c] text-neutral-200" : "border-[#e6e6df] text-neutral-800 bg-white"
            }`}
          >
            <Download className="w-3.5 h-3.5 text-teal-500" />
            <span>{t.nav.resume}</span>
          </a>

          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 dark:bg-teal-400 dark:hover:bg-teal-300 text-white dark:text-neutral-950 text-xs font-bold whitespace-nowrap transition-colors"
          >
            <span>{t.nav.getInTouch}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-neutral-500/10 transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 text-teal-300" />
            ) : (
              <Moon className="w-4 h-4 text-neutral-700" />
            )}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-neutral-500/10 cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          className={`pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2 rounded-3xl border backdrop-blur-xl py-4 px-5 ${
            isDarkMode ? "bg-[#0a0a0b]/90 border-white/10" : "bg-white/90 border-black/5"
          }`}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className="px-3 py-2.5 rounded-lg text-base font-medium hover:bg-neutral-500/10 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            <a
              href={RESUME_HREF}
              download
              className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-teal-700 dark:bg-teal-400 text-white dark:text-neutral-950 text-sm font-bold"
              onClick={() => setIsOpen(false)}
            >
              <Download className="w-4 h-4" />
              {t.nav.resume}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
