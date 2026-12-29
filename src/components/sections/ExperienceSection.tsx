"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useSite, useThemeStyles } from "@/context/site-context";

// Project links shown under each role, in the same order as t.experience.roles.
const roleLinks: { label: string; href: string }[][] = [
  [
    { label: "Listr", href: "https://listr.live" },
    { label: "jayakHub", href: "https://corporate.jayakhub.com/login" },
    { label: "nortra", href: "https://nortra.ai" },
  ],
  [
    { label: "Rozi", href: "https://roziapp.com/" },
    { label: "Hvrai", href: "https://www.hvrai.app/" },
    { label: "BC Appa", href: "https://admin.bcappa.com/dashboard/" },
    { label: "Sehat Kahani", href: "https://corp.sehatkahani.com/auth/login" },
  ],
  [{ label: "Taska", href: "https://taskaa-task.netlify.app/showDetails" }],
];

export function ExperienceSection() {
  const { isDarkMode, t } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const roles = t.experience.roles;
  const current = roles[active] ?? roles[0];

  return (
    <section className={`py-24 px-4 sm:px-6 border-b ${themeStyles.border} ${themeStyles.background} ${themeStyles.text}`}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-mono text-teal-700 dark:text-teal-300 font-semibold tracking-wider uppercase block mb-2">
            {t.experience.tag}
          </span>
          <h2 className="font-display text-4xl sm:text-6xl tracking-tight">{t.experience.title}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* Role switcher: vertical list on desktop, horizontal scroller on mobile */}
          <div
            role="tablist"
            aria-orientation="vertical"
            className="lg:col-span-4 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-1 px-1"
          >
            {roles.map((exp, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(idx)}
                  className={`relative shrink-0 w-64 lg:w-auto text-start rounded-2xl border px-5 py-4 transition-all cursor-pointer ${
                    isActive
                      ? isDarkMode
                        ? "bg-white/[0.06] border-teal-400/50"
                        : "bg-white border-teal-600/40 shadow-lg shadow-teal-900/5"
                      : `${themeStyles.card} opacity-70 hover:opacity-100`
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="exp-active-bar"
                      className="absolute ltr:left-0 rtl:right-0 top-4 bottom-4 w-1 rounded-full bg-teal-600 dark:bg-teal-300"
                    />
                  )}
                  <span className="flex items-center gap-2 font-mono text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                    {idx === 0 && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                    )}
                    {exp.duration}
                  </span>
                  <span className="block mt-1 text-lg font-bold leading-tight">{exp.company}</span>
                  <span className={`block text-xs mt-0.5 ${themeStyles.muted}`}>{exp.role}</span>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div
            role="tabpanel"
            className={`lg:col-span-8 relative overflow-hidden rounded-[2rem] border p-7 sm:p-10 min-h-[340px] ${themeStyles.card}`}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 ltr:-right-20 rtl:-left-20 h-64 w-64 rounded-full bg-teal-500/15 blur-3xl"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                {...(reduceMotion
                  ? {}
                  : {
                      initial: { opacity: 0, y: 14 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -10 },
                      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
                    })}
                className="relative"
              >
                <span
                  aria-hidden
                  className="absolute ltr:right-0 rtl:left-0 -top-4 text-[7rem] sm:text-[9rem] leading-none font-black text-teal-600/10 dark:text-teal-300/10 select-none"
                >
                  {String(active + 1).padStart(2, "0")}
                </span>

                <span className="relative inline-block font-mono text-xs font-semibold px-3 py-1 rounded-full bg-teal-600/10 text-teal-700 dark:text-teal-300 mb-5">
                  {current.duration}
                </span>
                <h3 className="relative text-3xl sm:text-4xl font-extrabold tracking-tight">{current.company}</h3>
                <p className="relative text-base font-semibold text-teal-700 dark:text-teal-300 mt-1 mb-5">
                  {current.role}
                </p>
                <p className={`relative ${themeStyles.muted} text-sm sm:text-base leading-relaxed max-w-2xl`}>
                  {current.desc}
                </p>

                {roleLinks[active] && (
                  <div className="relative flex flex-wrap gap-2.5 mt-8">
                    {roleLinks[active].map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`group inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-medium transition-colors hover:border-teal-500 hover:text-teal-700 dark:hover:text-teal-300 ${
                          isDarkMode ? "border-white/15 text-neutral-200" : "border-black/10 text-neutral-800 bg-white"
                        }`}
                      >
                        {link.label}
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
