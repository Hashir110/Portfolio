"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Github, Linkedin, Mail, ArrowUpRight, ArrowRight, BadgeCheck, Video } from "lucide-react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { useSite, useThemeStyles } from "@/context/site-context";

interface HeroSectionProps {
  showVideoIntro?: boolean;
}

export function HeroSection({ showVideoIntro = false }: HeroSectionProps) {
  const { isDarkMode, t } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);
  const reduceMotion = useReducedMotion();

  const [text] = useTypewriter({
    words: t.hero.roles,
    loop: 0,
    typeSpeed: 60,
    deleteSpeed: 35,
    delaySpeed: 2500,
  });

  // Staggered fade-up; skipped entirely for visitors who prefer reduced motion.
  const fadeUp = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const socialClass = `p-3 rounded-full border transition-colors hover:border-teal-400 hover:text-teal-700 dark:hover:text-teal-300 ${
    isDarkMode ? "border-[#26262c] text-neutral-400" : "border-[#e6e6df] text-neutral-600 bg-white"
  }`;

  const stats = [
    { value: t.hero.stats.projects, label: t.hero.stats.projectsLabel, sub: t.hero.stats.projectsSub },
    { value: t.hero.stats.experience, label: t.hero.stats.experienceLabel, sub: t.hero.stats.experienceSub },
    { value: t.hero.stats.quality, label: t.hero.stats.qualityLabel, sub: t.hero.stats.qualitySub },
  ];

  return (
    <section
      className={`relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-36 pb-20 sm:pt-44 lg:pt-60 lg:pb-28 border-b ${themeStyles.border} ${themeStyles.background} ${themeStyles.text}`}
    >
      {/* Decorative backdrop: dotted grid fading out + soft indigo glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-dots opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-teal-500/15 blur-3xl"
      />

      {/* Name as a background wordmark, so a visitor knows whose portfolio this is at a glance */}
      <motion.div
        aria-hidden
        dir="ltr"
        {...(reduceMotion
          ? {}
          : {
              initial: { opacity: 0, y: -16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
            })}
        className="pointer-events-none select-none absolute inset-x-0 top-20 sm:top-24 text-center whitespace-nowrap font-black uppercase leading-none tracking-tighter text-[8.4vw] bg-gradient-to-b from-teal-700/55 to-teal-700/5 dark:from-teal-300/50 dark:to-teal-300/5 bg-clip-text text-transparent"
      >
        Muhammad Hashir
      </motion.div>

      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Copy */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              {...fadeUp(0)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold ${
                isDarkMode
                  ? "border-teal-400/25 bg-teal-400/10 text-teal-300"
                  : "border-teal-200 bg-teal-50 text-teal-800"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{t.hero.badge}</span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight"
            >
              {t.hero.titlePrefix}
              <span className="text-gradient-accent">{t.hero.titleHighlight}</span>
            </motion.h1>

            <motion.p {...fadeUp(0.16)} className={`text-base sm:text-lg leading-relaxed max-w-xl ${themeStyles.muted}`}>
              {t.hero.bio}
            </motion.p>

            <motion.p
              {...fadeUp(0.22)}
              className="flex flex-wrap items-center gap-x-2 text-sm font-mono font-medium text-teal-700 dark:text-teal-300"
            >
              <span className={themeStyles.muted}>{t.hero.specialization}:</span>
              <span>
                {text}
                <Cursor cursorStyle="|" cursorColor="#14b8a6" />
              </span>
            </motion.p>

            <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-700 hover:bg-teal-800 dark:bg-teal-400 dark:hover:bg-teal-300 text-white dark:text-neutral-950 font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-lg shadow-teal-500/20"
              >
                <span>{t.hero.startConversation}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </Link>

              <Link
                href="/#projects"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full border font-semibold text-sm transition-colors hover:border-teal-400 ${
                  isDarkMode ? "border-[#26262c] text-neutral-100" : "border-[#d8d8cf] text-neutral-900 bg-white"
                }`}
              >
                <span>{t.hero.viewWork}</span>
                <ArrowUpRight className="w-4 h-4 text-teal-500" />
              </Link>

              <div className="flex items-center gap-2 ltr:ml-1 rtl:mr-1">
                <a href="https://github.com/Hashir110" target="_blank" rel="noreferrer" className={socialClass} aria-label="GitHub">
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-hashir-shaikh-b94854340/"
                  target="_blank"
                  rel="noreferrer"
                  className={socialClass}
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="mailto:contact@mhhashir.me" className={socialClass} aria-label="Email">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div
            {...(reduceMotion
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.96 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const },
                })}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[340px]">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[36px] bg-gradient-to-tr from-teal-500/30 via-emerald-500/20 to-cyan-500/20 blur-2xl"
              />
              <div
                className={`relative p-2 rounded-[30px] border ${
                  isDarkMode ? "bg-[#131316] border-[#26262c]" : "bg-white border-[#e6e6df] shadow-xl"
                }`}
              >
                <div className="relative overflow-hidden rounded-[22px] aspect-[4/5]">
                  <img
                    src="/hashir-about.jpg"
                    alt="Muhammad Hashir"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-3 bottom-3 p-3 rounded-2xl backdrop-blur-md bg-black/55 border border-white/10 flex items-center gap-3 text-white">
                    <div className="p-2 rounded-xl bg-teal-400/20 text-teal-200">
                      <BadgeCheck className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{t.hero.expTitle}</span>
                      <span className="text-neutral-300 text-[11px]">{t.hero.expSub}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {showVideoIntro && (
          <div className="mt-20 max-w-3xl mx-auto text-center space-y-5">
            <span className="font-mono text-xs font-semibold tracking-widest text-teal-700 dark:text-teal-300 uppercase">
              {t.hero.meetTag}
            </span>
            <h3 className="font-display text-4xl">{t.hero.quickIntroTitle}</h3>
            <p className={`${themeStyles.muted} text-sm sm:text-base`}>{t.hero.quickIntroDesc}</p>
            <div
              className={`relative aspect-video overflow-hidden rounded-2xl border ${
                isDarkMode ? "bg-[#131316] border-[#26262c]" : "bg-neutral-100 border-[#e6e6df]"
              }`}
            >
              <img
                src="/hashir-about.jpg"
                alt=""
                className="w-full h-full object-cover object-top opacity-40 blur-sm"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
                <div className="w-16 h-16 rounded-full bg-teal-500/30 border border-teal-300/50 flex items-center justify-center backdrop-blur-md">
                  <Video className="w-7 h-7" />
                </div>
                <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-black/40">
                  {t.hero.videoComingSoon}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Stats */}
        <motion.div
          {...(reduceMotion
            ? {}
            : {
                initial: { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, margin: "-60px" },
                transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className={`mt-20 grid grid-cols-1 sm:grid-cols-3 rounded-3xl border overflow-hidden ${
            isDarkMode ? "bg-[#131316] border-[#26262c] divide-[#26262c]" : "bg-white border-[#e6e6df] divide-[#e6e6df] shadow-sm"
          } divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse`}
        >
          {stats.map((s) => (
            <div key={s.label} className="p-7 text-center sm:text-start">
              <AnimatedCounter
                className="font-display text-5xl text-gradient-accent"
                value={s.value}
              />
              <h4 className="text-sm font-semibold mt-2">{s.label}</h4>
              <p className={`text-xs mt-1 ${themeStyles.muted}`}>{s.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
