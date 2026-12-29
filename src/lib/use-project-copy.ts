"use client";

import { useSite } from "@/context/site-context";
import { caseStudyContent } from "@/components/sections/CaseStudySection";
import type { ProjectItem } from "@/lib/projects";

export interface ProjectCopy {
  title: string;
  description: string;
  localizedCategory: string;
}

/** Localised title, description and category for a project, in the current language. */
export function useProjectCopy() {
  const { t, lang } = useSite();

  return (project: ProjectItem): ProjectCopy => {
    if (project.id === "quickresume") {
      const c = caseStudyContent[lang] ?? caseStudyContent.en;
      return {
        title: c.productName,
        description: c.productTagline,
        localizedCategory: t.portfolio.categories[1] ?? project.category,
      };
    }

    const tr = t.portfolio.projects.find((p) => p.id === project.id);
    return {
      title: tr?.title ?? project.id,
      description: tr?.description ?? "",
      localizedCategory: tr?.category || project.category,
    };
  };
}
