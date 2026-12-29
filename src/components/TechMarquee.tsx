"use client";

import { useSite, useThemeStyles } from "@/context/site-context";

const items = [
  "React",
  "Next.js",
  "TypeScript",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "React Native",
  "Expo",
  "Tailwind CSS",
  "AI / LLMs",
];

/** Scrolling tech strip shown right under the hero. Decorative, so hidden from screen readers. */
export function TechMarquee() {
  const { isDarkMode } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);

  return (
    <div
      aria-hidden
      dir="ltr"
      className={`overflow-hidden border-b py-5 ${themeStyles.border} ${themeStyles.background} [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]`}
    >
      <div className="flex w-max animate-marquee gap-10 text-sm font-mono font-medium text-neutral-500 dark:text-neutral-400">
        {[0, 1].flatMap((rep) =>
          items.map((item) => (
            <span key={`${rep}-${item}`} className="flex items-center gap-10 whitespace-nowrap">
              {item}
              <span className="text-teal-600 dark:text-teal-400">✦</span>
            </span>
          ))
        )}
      </div>
    </div>
  );
}
