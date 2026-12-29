"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowUpRight, Github, Smartphone, X } from "lucide-react";
import { useSite, useThemeStyles } from "@/context/site-context";
import { projects, type ProjectItem } from "@/lib/projects";
import { useProjectCopy } from "@/lib/use-project-copy";
import { caseStudyContent } from "@/components/sections/CaseStudySection";
import { QuickResumeDemo } from "@/components/QuickResumeDemo";
import type { Language } from "@/lib/translations";

const labels: Record<Language, { featured: string; readCase: string; details: string; scroll: string }> = {
  en: { featured: "Featured", readCase: "Read the case study", details: "View details", scroll: "Scroll to explore" },
  es: { featured: "Destacado", readCase: "Leer el caso de estudio", details: "Ver detalles", scroll: "Desplázate para explorar" },
  de: { featured: "Highlight", readCase: "Fallstudie lesen", details: "Details ansehen", scroll: "Zum Entdecken scrollen" },
  ar: { featured: "مميز", readCase: "اقرأ دراسة الحالة", details: "عرض التفاصيل", scroll: "مرّر للاستكشاف" },
  ur: { featured: "نمایاں", readCase: "کیس اسٹڈی پڑھیں", details: "تفصیل دیکھیں", scroll: "دیکھنے کے لیے اسکرول کریں" },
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

function hostOf(url?: string) {
  if (!url) return "";
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}

interface StackCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onPlayStore: () => void;
}

/** One card of the stack. It sticks under the nav and shrinks slightly as the next card slides over it. */
function StackCard({ project, index, total, progress, onPlayStore }: StackCardProps) {
  const { isDarkMode, t, lang } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);
  const copyFor = useProjectCopy();
  const reduceMotion = useReducedMotion();
  const copy = copyFor(project);
  const l = labels[lang] ?? labels.en;

  const targetScale = 1 - (total - index) * 0.035;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const num = String(index + 1).padStart(2, "0");
  const pipeline = (caseStudyContent[lang] ?? caseStudyContent.en).pipeline;

  const primaryBtn =
    "inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-teal-700 hover:bg-teal-800 dark:bg-teal-400 dark:hover:bg-teal-300 text-white dark:text-neutral-950 text-sm font-semibold transition-colors";
  const ghostBtn = `inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border text-sm font-semibold transition-colors hover:border-teal-500 ${
    isDarkMode ? "border-white/15" : "border-black/10 bg-white"
  }`;

  return (
    <div
      className="md:sticky mb-8 md:mb-[clamp(5rem,16vh,9rem)] last:mb-0"
      style={{ top: `calc(6rem + ${index * 16}px)` }}
    >
      <motion.article
        style={reduceMotion ? undefined : { scale, transformOrigin: "top center" }}
        className={`group relative overflow-hidden rounded-[2rem] border grid grid-cols-1 md:grid-cols-12 md:min-h-[460px] ${themeStyles.card} ${
          isDarkMode ? "shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]" : "shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)]"
        }`}
      >
        {/* soft glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 ltr:-right-24 rtl:-left-24 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl"
        />

        {/* Copy */}
        <div className="relative md:col-span-5 p-7 sm:p-10 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-sm font-semibold text-teal-700 dark:text-teal-300">
              {num}
              <span className="text-neutral-400"> / {String(total).padStart(2, "0")}</span>
            </span>
            <span className={`h-px flex-1 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />
            <span
              className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                project.featured
                  ? "bg-teal-700 text-white dark:bg-teal-400 dark:text-neutral-950"
                  : isDarkMode
                    ? "bg-white/10 text-neutral-200"
                    : "bg-black/5 text-neutral-700"
              }`}
            >
              {project.featured ? l.featured : copy.localizedCategory}
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] mb-4">{copy.title}</h3>
          <p className={`${themeStyles.muted} text-sm sm:text-base leading-relaxed mb-6`}>{copy.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-8">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className={`text-[11px] border ${
                  isDarkMode ? "border-white/10 text-neutral-300 bg-white/5" : "border-black/10 text-neutral-700 bg-black/[0.03]"
                }`}
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-3">
            <Link href={`/work/${project.slug}`} className={primaryBtn}>
              {project.featured ? l.readCase : l.details}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
            {project.isPlayStore ? (
              <button type="button" onClick={onPlayStore} className={`${ghostBtn} cursor-pointer`}>
                <Smartphone className="w-4 h-4" />
                Play Store
              </button>
            ) : project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                {t.portfolio.liveDemo}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : null}
            {project.codeUrl && (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                <Github className="w-4 h-4" />
                {t.portfolio.source}
              </a>
            )}
          </div>
        </div>

        {/* Visual */}
        <div
          className={`relative md:col-span-7 p-4 sm:p-6 md:p-8 md:ltr:pl-0 md:rtl:pr-0 flex ${
            project.image ? "items-center" : "items-stretch"
          }`}
        >
          {project.mockup && project.image ? (
            <Link
              href={`/work/${project.slug}`}
              aria-label={copy.title}
              className="relative block w-full overflow-hidden rounded-2xl bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 p-4 sm:p-7"
            >
              <div className="absolute inset-0 bg-dots opacity-20" />
              <img
                src={project.image}
                alt={copy.title}
                loading="lazy"
                className="relative block w-full h-auto rounded-[14px] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.55)] transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </Link>
          ) : project.image ? (
            <Link
              href={`/work/${project.slug}`}
              aria-label={copy.title}
              className={`relative block w-full overflow-hidden rounded-2xl border ${
                isDarkMode ? "border-white/10 bg-[#0d0d10]" : "border-black/10 bg-white"
              }`}
            >
              {/* browser chrome */}
              <div
                className={`flex items-center gap-2 px-4 py-2.5 border-b ${
                  isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-black/5 bg-black/[0.03]"
                }`}
                dir="ltr"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-3 flex-1 truncate rounded-md px-3 py-0.5 text-[11px] font-mono text-neutral-500 bg-black/5 dark:bg-white/5">
                  {hostOf(project.liveUrl) || copy.title}
                </span>
              </div>
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={copy.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
            </Link>
          ) : project.featured ? (
            <QuickResumeDemo />
          ) : (
            <div
              aria-hidden
              className="relative w-full min-h-[300px] rounded-2xl overflow-hidden bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 p-6 sm:p-8 flex items-center"
            >
              <div className="absolute inset-0 bg-dots opacity-20" />
              <ol className="relative w-full space-y-2.5" dir="ltr">
                {(project.highlights ?? pipeline).map((stage, i) => (
                  <li
                    key={stage}
                    className="flex items-center gap-3 rounded-xl bg-white/15 border border-white/25 backdrop-blur px-4 py-2.5 text-sm font-medium text-white transition-transform duration-300 group-hover:translate-x-1"
                    style={{ marginInlineStart: `${i % 2 === 0 ? 0 : 24}px`, transitionDelay: `${i * 40}ms` }}
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-[11px] font-mono">
                      {i + 1}
                    </span>
                    {stage}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const { isDarkMode, t, lang } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);
  const l = labels[lang] ?? labels.en;
  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);

  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  const showPlayStore = () => {
    setToast(playStoreMessages[lang] ?? playStoreMessages.en);
    setTimeout(() => setToast(null), 6000);
  };

  return (
    <section
      className={`py-24 px-4 sm:px-6 border-b relative ${themeStyles.border} ${themeStyles.background} ${themeStyles.text}`}
    >
      {toast && (
        <div
          role="status"
          className="fixed top-24 right-6 sm:right-8 z-[100] max-w-md bg-neutral-900 border border-teal-400/50 text-neutral-100 p-4 rounded-2xl shadow-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-4 duration-300"
        >
          <div className="p-2 rounded-lg bg-teal-400/20 text-teal-300 mt-0.5 shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div className="flex-1 text-xs leading-relaxed">
            <p className="font-bold text-teal-300 text-sm mb-1">{toast.title}</p>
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
        <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-teal-700 dark:text-teal-300 font-semibold tracking-wider uppercase block mb-2">
              {t.portfolio.tag}
            </span>
            <h2 className="font-display text-4xl sm:text-6xl tracking-tight">{t.portfolio.title}</h2>
          </div>
          <span className="hidden md:inline-flex items-center gap-2 text-xs font-mono text-neutral-500">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
            {l.scroll}
          </span>
        </div>

        <div ref={stackRef}>
          {projects.map((p, i) => (
            <StackCard
              key={p.id}
              project={p}
              index={i}
              total={projects.length}
              progress={scrollYProgress}
              onPlayStore={showPlayStore}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
