"use client";

import { Linkedin, ExternalLink } from "lucide-react";
import { useSite, useThemeStyles } from "@/context/site-context";

export function TestimonialsSection() {
  const { isDarkMode, t } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);

  return (
    <section className={`py-24 px-6 border-b border-neutral-800/50 ${themeStyles.background} ${themeStyles.text}`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-indigo-600 dark:text-indigo-300 font-semibold tracking-wider uppercase block mb-2">
            {t.testimonials.tag}
          </span>
          <h2 className={`text-3xl sm:text-5xl font-black tracking-tight ${isDarkMode ? "text-white" : "text-neutral-900"}`}>
            {t.testimonials.titlePrefix} <span className="text-indigo-600 dark:text-indigo-300">{t.testimonials.titleHighlight}</span>
          </h2>
          <p className={`${themeStyles.muted} text-sm sm:text-base mt-3 max-w-xl mx-auto`}>
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="space-y-6">
          {/* Card 1: Muhammad Saeed (Top Featured Banner) */}
          <div className={`p-8 lg:p-10 rounded-3xl ${themeStyles.testimonialBg} relative overflow-hidden transition-all duration-300`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className={`lg:col-span-4 flex flex-col items-start space-y-4 border-b lg:border-b-0 lg:border-r rtl:lg:border-r-0 rtl:lg:border-l ${isDarkMode ? "border-neutral-800/80" : "border-neutral-200"} pb-6 lg:pb-0 lg:pr-8 rtl:lg:pr-0 rtl:lg:pl-8`}>
                <div className="flex items-center gap-4">
                  <img
                    src="/saeed.png"
                    alt={t.testimonials.items[0].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500/40 ring-2 ring-indigo-500/20 shadow-md"
                  />
                  <div>
                    <h3 className={`text-lg font-bold leading-snug ${isDarkMode ? "text-white" : "text-neutral-900"}`}>{t.testimonials.items[0].name}</h3>
                    <span className="text-xs font-medium text-indigo-600 dark:text-indigo-300 block">{t.testimonials.items[0].role}</span>
                    <p className={`text-xs ${isDarkMode ? "text-neutral-400" : "text-neutral-600"}`}>{t.testimonials.items[0].company}</p>
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/in/muhammad-hashir-shaikh-b94854340/details/recommendations/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-xs font-medium text-indigo-600 dark:text-indigo-300 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-300" />
                  <span>{t.testimonials.verified}</span>
                  <ExternalLink className="w-3 h-3 text-indigo-400/80" />
                </a>
              </div>

              <div className="lg:col-span-8">
                <div className="max-h-48 sm:max-h-56 overflow-y-auto pr-3 custom-scrollbar">
                  <p className={`text-base sm:text-lg font-serif italic leading-relaxed whitespace-pre-line ${isDarkMode ? "text-neutral-200" : "text-neutral-800"}`}>
                    {t.testimonials.items[0].quote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cards 2 & 3: Bottom Grid (2: Salman Shaikh, 3: Aeiyan Khan) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 2: Muhammad Salman Shaikh */}
            <div className={`p-8 rounded-3xl ${themeStyles.testimonialBg} relative overflow-hidden flex flex-col justify-between min-h-[280px] sm:min-h-[300px] space-y-6 transition-all duration-300`}>
              <div className="max-h-44 overflow-y-auto pr-2 custom-scrollbar relative z-10">
                <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${isDarkMode ? "text-neutral-200" : "text-neutral-800"}`}>
                  {t.testimonials.items[1].quote}
                </p>
              </div>

              <div className={`flex items-center justify-between pt-4 border-t ${isDarkMode ? "border-neutral-800/80" : "border-neutral-200"} relative z-10`}>
                <div className="flex items-center gap-3">
                  <img
                    src="/bhai.jpg"
                    alt={t.testimonials.items[1].name}
                    className="w-11 h-11 rounded-full object-cover border border-indigo-500/40 ring-1 ring-indigo-500/20 shadow-sm"
                  />
                  <div>
                    <h4 className={`text-sm font-bold ${isDarkMode ? "text-white" : "text-neutral-900"}`}>{t.testimonials.items[1].name}</h4>
                    <span className="text-[11px] text-indigo-600 dark:text-indigo-300 font-medium">{t.testimonials.items[1].role}</span>
                    <p className={`text-[11px] ${isDarkMode ? "text-neutral-400" : "text-neutral-600"}`}>{t.testimonials.items[1].company}</p>
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/in/muhammad-hashir-shaikh-b94854340/details/recommendations/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-xs font-medium text-indigo-600 dark:text-indigo-300 transition-colors shrink-0"
                >
                  <Linkedin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-300" />
                  <span>{t.testimonials.verified}</span>
                  <ExternalLink className="w-3 h-3 text-indigo-400/80" />
                </a>
              </div>
            </div>

            {/* Card 3: Aeiyan Khan */}
            <div className={`p-8 rounded-3xl ${themeStyles.testimonialBg} relative overflow-hidden flex flex-col justify-between min-h-[280px] sm:min-h-[300px] space-y-6 transition-all duration-300`}>
              <div className="max-h-44 overflow-y-auto pr-2 custom-scrollbar relative z-10">
                <p className={`text-sm sm:text-base font-serif italic leading-relaxed whitespace-pre-line ${isDarkMode ? "text-neutral-200" : "text-neutral-800"}`}>
                  {t.testimonials.items[2].quote}
                </p>
              </div>

              <div className={`flex items-center justify-between pt-4 border-t ${isDarkMode ? "border-neutral-800/80" : "border-neutral-200"} relative z-10`}>
                <div className="flex items-center gap-3">
                  <img
                    src="/eeiyan.png"
                    alt={t.testimonials.items[2].name}
                    className="w-11 h-11 rounded-full object-cover border border-indigo-500/40 ring-1 ring-indigo-500/20 shadow-sm"
                  />
                  <div>
                    <h4 className={`text-sm font-bold ${isDarkMode ? "text-white" : "text-neutral-900"}`}>{t.testimonials.items[2].name}</h4>
                    <span className="text-[11px] text-indigo-600 dark:text-indigo-300 font-medium">{t.testimonials.items[2].role}</span>
                    <p className={`text-[11px] ${isDarkMode ? "text-neutral-400" : "text-neutral-600"}`}>{t.testimonials.items[2].company}</p>
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/in/muhammad-hashir-shaikh-b94854340/details/recommendations/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-xs font-medium text-indigo-600 dark:text-indigo-300 transition-colors shrink-0"
                >
                  <Linkedin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-300" />
                  <span>{t.testimonials.verified}</span>
                  <ExternalLink className="w-3 h-3 text-indigo-400/80" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
