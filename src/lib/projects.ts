export interface ProjectItem {
  id: string;
  slug: string;
  category: "Full Stack" | "Web Apps" | "Mobile Apps";
  image?: string;
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
  isPrivate?: boolean;
  isPlayStore?: boolean;
  featured?: boolean;
}

// Quick Resume Ready is the flagship: it has no screenshot yet, so it renders
// a designed visual instead of an image. Its copy lives in CaseStudySection.
export const projects: ProjectItem[] = [
  {
    id: "quickresume",
    slug: "quick-resume-ready",
    category: "Full Stack",
    tags: ["Next.js", "Chrome Extension (MV3)", "Prisma", "PostgreSQL", "Gemini / OpenAI"],
    liveUrl: "https://quick-resume-ready.vercel.app",
    codeUrl: "https://github.com/Hashir110/Resume-extension",
    featured: true,
  },
  {
    id: "rozi",
    slug: "rozi",
    category: "Full Stack",
    image: "/roziAndFrame.png",
    tags: ["React", "Nest.js", "PostgreSQL", "Payment Gateways"],
    liveUrl: "https://roziapp.com/",
    isPrivate: true,
  },
  {
    id: "whiterock",
    slug: "whiterock-companion",
    category: "Mobile Apps",
    image: "/whiterockcompanionend.jpg",
    tags: ["React Native", "Expo", "Node.js", "Mobile UX"],
    isPlayStore: true,
    isPrivate: true,
  },
  {
    id: "listr",
    slug: "listr",
    category: "Web Apps",
    image: "/listr.live.png",
    tags: ["React.js", "Next.js", "Tailwind CSS", "Task Management"],
    liveUrl: "https://listr.live/en",
    isPrivate: true,
  },
  {
    id: "jayakhub",
    slug: "jayakhub",
    category: "Full Stack",
    image: "/jayakHub.png",
    tags: ["React.js", "Tailwind CSS", "Authentication", "Corporate Portal"],
    liveUrl: "https://corporate.jayakhub.com/login",
    isPrivate: true,
  },
  {
    id: "hvrai",
    slug: "hero-villain-republic",
    category: "Web Apps",
    image: "/Screenshot 2025-08-26 114443.png",
    tags: ["React.js", "Tailwind CSS", "Blog Platform"],
    liveUrl: "https://www.hvrai.app/",
    isPrivate: true,
  },
  {
    id: "bcappa",
    slug: "bc-appa-admin",
    category: "Full Stack",
    image: "/Screenshot 2025-08-26 115602.png",
    tags: ["React.js", "Nest.js", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://admin.bcappa.com/dashboard/",
    isPrivate: true,
  },
];

export function getProject(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
