"use client";

import { useSite } from "@/context/site-context";
import { caseStudyContent } from "@/components/sections/CaseStudySection";
import type { ProjectItem } from "@/lib/projects";

export interface ProjectCopy {
  title: string;
  description: string;
  localizedCategory: string;
}

// Same order as t.portfolio.categories: All, Full Stack, Web Apps, Mobile Apps.
const categoryIndex: Record<ProjectItem["category"], number> = {
  "Full Stack": 1,
  "Web Apps": 2,
  "Mobile Apps": 3,
};

/** Localised title, description and category for a project, in the current language. */
export function useProjectCopy() {
  const { t, lang } = useSite();

  return (project: ProjectItem): ProjectCopy => {
    const localizedCategory = t.portfolio.categories[categoryIndex[project.category]] ?? project.category;

    if (project.id === "quickresume") {
      const c = caseStudyContent[lang] ?? caseStudyContent.en;
      return { title: c.productName, description: c.productTagline, localizedCategory };
    }

    if (project.copy) {
      const c = project.copy[lang] ?? project.copy.en;
      return { title: c.title, description: c.description, localizedCategory };
    }

    const tr = t.portfolio.projects.find((p) => p.id === project.id);
    return {
      title: tr?.title ?? project.id,
      description: tr?.description ?? "",
      localizedCategory: tr?.category || localizedCategory,
    };
  };
}
