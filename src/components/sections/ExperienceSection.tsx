"use client";

import { motion, useReducedMotion } from "framer-motion";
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

  return (
    <section className={`py-24 px-6 border-b ${themeStyles.border} ${themeStyles.background} ${themeStyles.text}`}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <span className="text-xs font-mono text-indigo-600 dark:text-indigo-300 font-semibold tracking-wider uppercase block mb-2">
            {t.experience.tag}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight">{t.experience.title}</h2>
        </div>

        <ol className={`relative max-w-3xl ltr:border-l rtl:border-r ${themeStyles.border} ltr:ml-3 rtl:mr-3 space-y-10`}>
          {t.experience.roles.map((exp, idx) => (
            <motion.li
              key={idx}
              {...(reduceMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 18 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, margin: "-40px" },
                    transition: { duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] as const },
                  })}
              className="relative ltr:pl-8 rtl:pr-8"
            >
              {/* Timeline dot: the first (current) role is filled */}
              <span
                aria-hidden
                className={`absolute top-1.5 ltr:-left-[7px] rtl:-right-[7px] h-3.5 w-3.5 rounded-full border-2 ${
                  idx === 0
                    ? "bg-indigo-600 dark:bg-indigo-400 border-indigo-200 dark:border-indigo-900"
                    : `${themeStyles.background} border-indigo-400`
                }`}
              />

              <div className={`p-6 sm:p-7 rounded-3xl border ${themeStyles.card}`}>
                <span className="inline-block font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-300 mb-2">
                  {exp.duration}
                </span>
                <h3 className="text-xl font-bold">{exp.company}</h3>
                <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300 mb-3">{exp.role}</p>
                <p className={`${themeStyles.muted} text-sm leading-relaxed`}>{exp.desc}</p>

                {roleLinks[idx] && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {roleLinks[idx].map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`px-3 py-1 rounded-full border text-xs font-medium transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-300 ${
                          isDarkMode ? "border-[#26262c] text-neutral-300" : "border-[#e6e6df] text-neutral-700 bg-white"
                        }`}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
