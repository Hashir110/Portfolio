"use client";

import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { useSite, useThemeStyles } from "@/context/site-context";

/** Sticky bottom bar for small screens only: the two actions a recruiter wants. */
export function MobileCtaBar() {
  const { isDarkMode, t } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);

  return (
    <>
      {/* Spacer so the fixed bar never covers the footer's last line */}
      <div className="h-16 sm:hidden" aria-hidden />
      <div
        className={`sm:hidden fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-xl px-4 py-3 flex gap-3 ${themeStyles.header}`}
      >
        <a
          href="/Muhammad-Hashir-Resume.pdf"
          download
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full border text-sm font-semibold ${
            isDarkMode ? "border-[#26262c]" : "border-[#d8d8cf] bg-white"
          }`}
        >
          <Download className="w-4 h-4 text-indigo-500" />
          {t.nav.resume}
        </a>
        <Link
          href="/#contact"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400 text-white dark:text-neutral-950 text-sm font-bold"
        >
          {t.nav.getInTouch}
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </Link>
      </div>
    </>
  );
}
