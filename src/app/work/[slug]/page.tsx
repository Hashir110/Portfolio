import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/ProjectDetail";
import { getProject, projects } from "@/lib/projects";

// Static export: every project page is generated at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const titles: Record<string, string> = {
  "quick-resume-ready": "Quick Resume Ready - AI Job-Application Assistant",
  "asaan-pos": "ASAAN POS - Rice Wholesale POS & Inventory",
  rozi: "Rozi Web Application",
  "whiterock-companion": "Whiterock Companion App",
  listr: "Listr - Task & Productivity Platform",
  jayakhub: "JayaKHub - Corporate Management Portal",
  "hero-villain-republic": "Hero Villain Republic",
  "bc-appa-admin": "BC Appa Admin Portal",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = titles[slug];
  if (!title) return {};
  return {
    title,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}
