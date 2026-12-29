"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSite, useThemeStyles } from "@/context/site-context";
import { projects, type ProjectItem } from "@/lib/projects";
import { useProjectCopy } from "@/lib/use-project-copy";
import { CaseStudySection } from "@/components/sections/CaseStudySection";
import type { Language } from "@/lib/translations";

const labels: Record<Language, { back: string; stack: string; other: string; playStore: string }> = {
  en: { back: "All projects", stack: "Tech stack", other: "Other projects", playStore: "Live on Google Play Store" },
  es: { back: "Todos los proyectos", stack: "Tecnologías", other: "Otros proyectos", playStore: "Disponible en Google Play Store" },
  de: { back: "Alle Projekte", stack: "Technologien", other: "Weitere Projekte", playStore: "Im Google Play Store verfügbar" },
  ar: { back: "كل المشاريع", stack: "التقنيات", other: "مشاريع أخرى", playStore: "متوفر على متجر Google Play" },
  ur: { back: "تمام پروجیکٹس", stack: "ٹیک اسٹیک", other: "دیگر پروجیکٹس", playStore: "گوگل پلے اسٹور پر لائیو" },
};

export function ProjectDetail({ project }: { project: ProjectItem }) {
  const { isDarkMode, t, lang } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);
  const copyFor = useProjectCopy();
  const copy = copyFor(project);
  const l = labels[lang] ?? labels.en;
  const related = projects.filter((p) => p.id !== project.id).slice(0, 3);

  const primaryBtn =
    "inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-400 dark:hover:bg-indigo-300 text-white dark:text-neutral-950 text-sm font-semibold transition-colors";
  const ghostBtn = `inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border text-sm font-semibold transition-colors hover:border-indigo-400 ${
    isDarkMode ? "border-[#26262c]" : "border-[#d8d8cf] bg-white"
  }`;
  const tagClass = `text-xs border ${
    isDarkMode ? "border-[#26262c] text-neutral-300 bg-[#1a1a1f]" : "border-[#e6e6df] text-neutral-700 bg-neutral-100"
  }`;

  return (
    <main className={`${themeStyles.background} ${themeStyles.text}`}>
      <section className={`px-6 pt-12 pb-16 border-b ${themeStyles.border}`}>
        <div className="max-w-5xl mx-auto">
          <Link
            href="/#projects"
            className={`inline-flex items-center gap-1.5 text-sm ${themeStyles.muted} hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors mb-8`}
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            {l.back}
          </Link>

          <span className="block text-xs font-mono text-indigo-600 dark:text-indigo-300 font-semibold tracking-wider uppercase mb-3">
            {copy.localizedCategory}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] tracking-tight mb-5">{copy.title}</h1>
          <p className={`${themeStyles.muted} text-base sm:text-lg leading-relaxed max-w-3xl mb-8`}>
            {copy.description}
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                {t.portfolio.liveDemo}
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.codeUrl && (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                <Github className="w-4 h-4" />
                {t.portfolio.source}
              </a>
            )}
            {project.isPlayStore && (
              <span className={`${ghostBtn} cursor-default`}>
                <Smartphone className="w-4 h-4 text-indigo-500" />
                {l.playStore}
              </span>
            )}
          </div>

          {project.image && (
            <div
              className={`rounded-3xl border overflow-hidden mb-10 ${
                isDarkMode ? "border-[#26262c] bg-[#131316]" : "border-[#e6e6df] bg-white shadow-sm"
              }`}
            >
              <img src={project.image} alt={copy.title} className="w-full h-auto object-cover" />
            </div>
          )}

          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">{l.stack}</h2>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline" className={tagClass}>
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* The flagship carries the full write-up */}
      {project.featured && <CaseStudySection />}

      <section className={`px-6 py-16 ${themeStyles.background}`}>
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl mb-8">{l.other}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((p) => {
              const c = copyFor(p);
              return (
                <Link
                  key={p.id}
                  href={`/work/${p.slug}`}
                  className={`group rounded-2xl border p-5 transition-all hover:-translate-y-0.5 ${themeStyles.card}`}
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                    {c.localizedCategory}
                  </span>
                  <h3 className="font-bold mt-1 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                    {c.title}
                  </h3>
                  <p className={`${themeStyles.muted} text-xs line-clamp-2`}>{c.description}</p>
                  <ArrowRight className="w-4 h-4 mt-3 text-indigo-500 rtl:rotate-180" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
