"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, FileDown, ShieldAlert, X } from "lucide-react";
import { useSite } from "@/context/site-context";

const STEPS = ["Detect", "Match", "Review", "Export"] as const;
const STEP_MS = 3400;

/**
 * Animated, clickable mock of the Quick Resume Ready side panel. All content is sample
 * data and is labelled as such. It walks through the real pipeline: detect the job,
 * match requirements to resume evidence, review a cited change, block a fabricated number.
 */
export function QuickResumeDemo() {
  const { isDarkMode } = useSite();
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(reduceMotion ? 2 : 0);
  const [hovered, setHovered] = useState(false);
  const [userPicked, setUserPicked] = useState(false);

  // Auto-play until the visitor takes over by clicking a step or hovering.
  useEffect(() => {
    if (reduceMotion || hovered || userPicked) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [step, hovered, userPicked, reduceMotion]);

  const win = isDarkMode ? "bg-[#0d0d10] text-neutral-100 border-white/10" : "bg-white text-neutral-900 border-black/10";
  const soft = isDarkMode ? "bg-white/[0.05] border-white/10" : "bg-black/[0.03] border-black/10";
  const muted = isDarkMode ? "text-neutral-400" : "text-neutral-500";
  const bar = isDarkMode ? "bg-white/10" : "bg-black/10";

  const reqs = [
    { label: "React", ok: true, note: "Evidence: Experience, Samarix" },
    { label: "TypeScript", ok: true, note: "Evidence: Skills" },
    { label: "Kubernetes", ok: false, note: "Not found, never claimed" },
  ];

  const fade = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <div
      className="relative w-full self-stretch rounded-2xl overflow-hidden bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 p-4 sm:p-6 flex flex-col justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      dir="ltr"
    >
      <div aria-hidden className="absolute inset-0 bg-dots opacity-20" />

      <div className={`relative rounded-xl border shadow-2xl overflow-hidden ${win}`}>
        {/* browser chrome */}
        <div className={`flex items-center gap-2 px-3.5 py-2 border-b ${soft}`}>
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className={`ml-3 flex-1 truncate rounded-md px-3 py-0.5 text-[10px] font-mono ${muted} ${bar}`}>
            jobs.example.com/senior-frontend-engineer
          </span>
        </div>

        <div className="grid grid-cols-5 min-h-[320px]">
          {/* job posting (sample) */}
          <div className={`col-span-2 hidden sm:block p-4 border-r ${isDarkMode ? "border-white/10" : "border-black/10"}`}>
            <p className="text-[13px] font-bold leading-tight">Senior Frontend Engineer</p>
            <p className={`text-[10px] mt-0.5 ${muted}`}>Acme Inc. · Remote</p>
            <div className="mt-4 space-y-2">
              {[92, 100, 84, 96, 70].map((w, i) => (
                <div key={i} className={`h-1.5 rounded-full ${bar}`} style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {reqs.map((r) => (
                <motion.span
                  key={r.label}
                  animate={{
                    opacity: step >= 1 ? 1 : 0.35,
                    scale: step === 1 ? 1.04 : 1,
                  }}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                    step >= 1
                      ? r.ok
                        ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-300"
                        : "bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-300"
                      : `${soft} ${muted}`
                  }`}
                >
                  {r.label}
                </motion.span>
              ))}
            </div>
          </div>

          {/* extension side panel */}
          <div className="col-span-5 sm:col-span-3 p-4 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold tracking-tight">Quick Resume Ready</span>
              <span className={`text-[9px] font-mono uppercase tracking-wider ${muted}`}>Sample data</span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 mb-4" role="tablist" aria-label="Demo steps">
              {STEPS.map((label, i) => (
                <button
                  key={label}
                  role="tab"
                  aria-selected={step === i}
                  onClick={() => {
                    setStep(i);
                    setUserPicked(true);
                  }}
                  className={`relative overflow-hidden rounded-md py-1.5 text-[10px] font-semibold border transition-colors cursor-pointer ${
                    step === i
                      ? "bg-teal-700 border-teal-700 text-white dark:bg-teal-400 dark:border-teal-400 dark:text-neutral-950"
                      : `${soft} ${muted} hover:border-teal-500`
                  }`}
                >
                  {i + 1}. {label}
                </button>
              ))}
            </div>

            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div key={step} {...fade} className="space-y-2">
                  {step === 0 &&
                    [
                      ["Job title", "Senior Frontend Engineer"],
                      ["Company", "Acme Inc."],
                      ["Description", "Captured from the page"],
                    ].map(([k, v], i) => (
                      <motion.div
                        key={k}
                        initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.18 }}
                        className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 ${soft}`}
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                        </span>
                        <span className={`text-[10px] w-16 shrink-0 ${muted}`}>{k}</span>
                        <span className="text-[11px] font-semibold truncate">{v}</span>
                      </motion.div>
                    ))}

                  {step === 1 &&
                    reqs.map((r, i) => (
                      <motion.div
                        key={r.label}
                        initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.18 }}
                        className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 ${soft}`}
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full text-white ${
                            r.ok ? "bg-emerald-500" : "bg-red-500"
                          }`}
                        >
                          {r.ok ? <Check className="w-2.5 h-2.5" strokeWidth={3} /> : <X className="w-2.5 h-2.5" strokeWidth={3} />}
                        </span>
                        <span className="text-[11px] font-semibold w-20 shrink-0">{r.label}</span>
                        <span className={`text-[10px] truncate ${muted}`}>{r.note}</span>
                      </motion.div>
                    ))}

                  {step === 2 && (
                    <div className={`rounded-lg border p-3 ${soft}`}>
                      <span className={`text-[9px] font-mono uppercase tracking-wider ${muted}`}>Summary rewrite</span>
                      <p className={`mt-1.5 text-[11px] leading-snug line-through decoration-red-400/60 ${muted}`}>
                        Developer with experience in web apps.
                      </p>
                      <p className="mt-1.5 text-[11px] leading-snug font-medium">
                        Full Stack Engineer building production React and TypeScript apps, matched to this role.
                      </p>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-teal-600/10 text-teal-700 dark:text-teal-300 text-[9px] font-mono">
                          cites: experience[0]
                        </span>
                        <div className="flex gap-1.5">
                          <span className={`px-2.5 py-1 rounded-md border text-[10px] font-semibold ${soft}`}>Reject</span>
                          <motion.span
                            animate={reduceMotion ? {} : { scale: [1, 1.08, 1] }}
                            transition={{ delay: 1.2, duration: 0.4 }}
                            className="px-2.5 py-1 rounded-md bg-teal-700 dark:bg-teal-400 text-white dark:text-neutral-950 text-[10px] font-bold"
                          >
                            Accept
                          </motion.span>
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <>
                      <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3">
                        <div className="flex items-center gap-1.5 text-red-600 dark:text-red-300">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-bold">Blocked by number guard</span>
                        </div>
                        <p className={`mt-1.5 text-[11px] line-through decoration-red-400/70 ${muted}`}>
                          Cut page load time by 40%.
                        </p>
                        <p className="mt-1 text-[10px] text-red-600/90 dark:text-red-300/90">
                          &ldquo;40%&rdquo; does not appear in your resume.
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 border-emerald-500/30 bg-emerald-500/10">
                        <span className="text-[10px] text-emerald-700 dark:text-emerald-300 font-medium">
                          Original resume untouched
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-teal-700 dark:bg-teal-400 px-2.5 py-1 text-[10px] font-bold text-white dark:text-neutral-950">
                          <FileDown className="w-3 h-3" />
                          Download PDF
                        </span>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* autoplay progress */}
            <div className={`mt-4 h-0.5 rounded-full overflow-hidden ${bar}`}>
              {!reduceMotion && !userPicked && (
                <motion.div
                  key={`${step}-${hovered}`}
                  className="h-full bg-teal-600 dark:bg-teal-300"
                  initial={{ width: hovered ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: hovered ? 0 : STEP_MS / 1000, ease: "linear" }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
