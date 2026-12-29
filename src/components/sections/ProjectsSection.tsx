"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowUpRight, ExternalLink, Github, Smartphone, X } from "lucide-react";
import { useSite, useThemeStyles } from "@/context/site-context";
import { projects, type ProjectItem } from "@/lib/projects";
import { useProjectCopy } from "@/lib/use-project-copy";
import { caseStudyContent } from "@/components/sections/CaseStudySection";
import type { Language } from "@/lib/translations";

const labels: Record<Language, { featured: string; readCase: string; details: string; moreWork: string }> = {
  en: { featured: "Featured project", readCase: "Read the case study", details: "View details", moreWork: "More work" },
  es: { featured: "Proyecto destacado", readCase: "Leer el caso de estudio", details: "Ver detalles", moreWork: "Más trabajos" },
  de: { featured: "Hauptprojekt", readCase: "Fallstudie lesen", details: "Details ansehen", moreWork: "Weitere Arbeiten" },
  ar: { featured: "مشروع مميز", readCase: "اقرأ دراسة الحالة", details: "عرض التفاصيل", moreWork: "المزيد من الأعمال" },
  ur: { featured: "نمایاں پروجیکٹ", readCase: "کیس اسٹڈی پڑھیں", details: "تفصیل دیکھیں", moreWork: "مزید کام" },
};

const playStoreMessages: Record<Language, { title: string; message: string }> = {
  ur: {
    title: "گوگل پلے اسٹور پر دستیاب ہے",
    message: 'یہ ایپ گوگل پلے اسٹور پر لائیو ہے۔ براہ کرم پلے اسٹور پر "Whiterock Companion App" سرچ کر کے ڈاؤن لوڈ کریں۔',
  },
  ar: {
    title: "متوفر على متجر Google Play",
    message: 'هذا التطبيق متوفر الآن! يرجى البحث عن "Whiterock Companion App" مباشرة على متجر بلاي.',
  },
  es: {
    title: "Disponible en Google Play Store",
    message: '¡Esta aplicación ya está disponible! Puedes buscar "Whiterock Companion App" directamente en Play Store.',
  },
  de: {
    title: "Im Google Play Store verfügbar",
    message: 'Diese App ist live im Google Play Store! Suchen Sie einfach nach "Whiterock Companion App" im Play Store.',
  },
  en: {
    title: "Available on Google Play Store",
    message: 'This app is live! Search for "Whiterock Companion App" directly on Google Play Store to install.',
  },
};

export function ProjectsSection() {
  const { isDarkMode, t, lang } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);
  const copyFor = useProjectCopy();
  const reduceMotion = useReducedMotion();
  const l = labels[lang] ?? labels.en;
  const [activeCategory, setActiveCategory] = useState("All");
  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);

  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const filtered = activeCategory === "All" ? others : others.filter((p) => p.category === activeCategory);

  const tagClass = `text-[10px] border ${
    isDarkMode
      ? "border-[#26262c] text-neutral-300 bg-[#1a1a1f]"
      : "border-[#e6e6df] text-neutral-700 bg-neutral-100"
  }`;

  const primaryBtn =
    "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-400 dark:hover:bg-indigo-300 text-white dark:text-neutral-950 text-xs font-semibold transition-colors";
  const ghostBtn = `inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-semibold transition-colors hover:border-indigo-400 ${
    isDarkMode ? "border-[#26262c]" : "border-[#d8d8cf] bg-white"
  }`;

  const reveal = (i: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-40px" },
          transition: { duration: 0.5, delay: Math.min(i, 5) * 0.06, ease: [0.22, 1, 0.36, 1] as const },
        };

  const showPlayStore = () => {
    setToast(playStoreMessages[lang] ?? playStoreMessages.en);
    setTimeout(() => setToast(null), 6000);
  };

  const renderCard = (project: ProjectItem, i: number) => {
    const copy = copyFor(project);
    return (
      <motion.article
        key={project.id}
        {...reveal(i)}
        className={`group flex flex-col rounded-3xl border overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl ${themeStyles.card}`}
      >
        <Link href={`/work/${project.slug}`} className="block">
          <div className={`relative overflow-hidden aspect-video ${isDarkMode ? "bg-[#1a1a1f]" : "bg-neutral-100"}`}>
            <img
              src={project.image}
              alt={copy.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute top-3 left-3 rtl:left-auto rtl:right-3 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/55 text-white backdrop-blur">
              {copy.localizedCategory}
            </span>
          </div>
        </Link>

        <div className="flex flex-col flex-1 p-6">
          <h3 className="text-lg font-bold leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
            <Link href={`/work/${project.slug}`}>{copy.title}</Link>
          </h3>
          <p className={`${themeStyles.muted} text-xs leading-relaxed mt-2 line-clamp-3`}>{copy.description}</p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline" className={tagClass}>
                {tag}
              </Badge>
            ))}
          </div>

          <div className="mt-auto pt-6 flex items-center gap-3">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300 hover:underline"
            >
              {l.details}
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>

            {project.isPlayStore ? (
              <button
                type="button"
                onClick={showPlayStore}
                className={`${primaryBtn} ltr:ml-auto rtl:mr-auto cursor-pointer`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Play Store</span>
              </button>
            ) : project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${primaryBtn} ltr:ml-auto rtl:mr-auto`}
              >
                <span>{t.portfolio.liveDemo}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="ltr:ml-auto rtl:mr-auto text-xs text-neutral-500">{t.portfolio.comingSoon}</span>
            )}
          </div>
        </div>
      </motion.article>
    );
  };

  const featuredCopy = featured ? copyFor(featured) : null;
  const pipeline = (caseStudyContent[lang] ?? caseStudyContent.en).pipeline;

  return (
    <section
      className={`py-24 px-6 border-b relative ${themeStyles.border} ${themeStyles.background} ${themeStyles.text}`}
    >
      {toast && (
        <div
          role="status"
          className="fixed top-24 right-6 sm:right-8 z-[100] max-w-md bg-neutral-900 border border-indigo-400/50 text-neutral-100 p-4 rounded-2xl shadow-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-4 duration-300"
        >
          <div className="p-2 rounded-lg bg-indigo-400/20 text-indigo-300 mt-0.5 shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div className="flex-1 text-xs leading-relaxed">
            <p className="font-bold text-indigo-300 text-sm mb-1">{toast.title}</p>
            <p className="text-neutral-300">{toast.message}</p>
          </div>
          <button
            onClick={() => setToast(null)}
            className="text-neutral-400 hover:text-white p-1 rounded-md transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-mono text-indigo-600 dark:text-indigo-300 font-semibold tracking-wider uppercase block mb-2">
            {t.portfolio.tag}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight">{t.portfolio.title}</h2>
        </div>

        {/* Flagship project */}
        {featured && featuredCopy && (
          <motion.article
            {...reveal(0)}
            className={`mb-14 grid grid-cols-1 lg:grid-cols-2 rounded-3xl border overflow-hidden ${themeStyles.card}`}
          >
            <div className="p-8 sm:p-10 flex flex-col justify-center">
              <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                {l.featured}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl leading-tight mb-3">{featuredCopy.title}</h3>
              <p className={`${themeStyles.muted} text-sm leading-relaxed mb-5`}>{featuredCopy.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-7">
                {featured.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className={tagClass}>
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={`/work/${featured.slug}`} className={primaryBtn}>
                  {l.readCase}
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
                {featured.liveUrl && (
                  <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                    {t.portfolio.liveDemo}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {featured.codeUrl && (
                  <a href={featured.codeUrl} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                    <Github className="w-3.5 h-3.5" />
                    {t.portfolio.source}
                  </a>
                )}
              </div>
            </div>

            {/* Designed visual: the AI pipeline, instead of a screenshot we don't have */}
            <div
              aria-hidden
              className="relative min-h-[260px] bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-8 sm:p-10 flex items-center"
            >
              <div className="absolute inset-0 bg-dots opacity-20" />
              <ol className="relative w-full space-y-2.5" dir="ltr">
                {pipeline.map((stage, i) => (
                  <li
                    key={stage}
                    className="flex items-center gap-3 rounded-xl bg-white/12 border border-white/20 backdrop-blur px-4 py-2.5 text-sm font-medium text-white"
                    style={{ marginInlineStart: `${i % 2 === 0 ? 0 : 20}px` }}
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-[11px] font-mono">
                      {i + 1}
                    </span>
                    {stage}
                  </li>
                ))}
              </ol>
            </div>
          </motion.article>
        )}

        {/* Filter + grid */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">{l.moreWork}</h3>
          <div
            className={`flex flex-wrap gap-1 p-1 rounded-full border ${
              isDarkMode ? "bg-[#131316] border-[#26262c]" : "bg-white border-[#e6e6df]"
            }`}
          >
            {["All", "Full Stack", "Web Apps", "Mobile Apps"].map((cat, idx) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-indigo-600 dark:bg-indigo-400 text-white dark:text-neutral-950"
                    : isDarkMode
                      ? "text-neutral-400 hover:text-white"
                      : "text-neutral-600 hover:text-neutral-900"
                }`}
              >
                {t.portfolio.categories[idx] || cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((p, i) => renderCard(p, i))}
        </div>
      </div>
    </section>
  );
}
