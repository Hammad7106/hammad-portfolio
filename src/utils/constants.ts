import type { NavigationItem } from "@/types";

export const SITE_NAME = "Hammad Mubeen";
export const SITE_TITLE =
  "Hammad Mubeen | Full Stack Software Engineer";
export const SITE_TAGLINE =
  "Full Stack Software Engineer specializing in scalable backends, AI/RAG pipelines, and cloud-hosted systems.";
export const SITE_DESCRIPTION =
  "Full Stack Engineer with 5+ years of experience building scalable backend applications, microservice architectures, and AI-powered workflows with Python, Django, FastAPI, React, and Next.js.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const SITE_EMAIL = "hammadmubeen430@gmail.com";
export const SITE_GITHUB = "https://github.com/Hammad7106";
export const SITE_LINKEDIN =
  "https://www.linkedin.com/in/hammad-mubeen-14b81625a/";
export const RESUME_PATH = "/hammad-mubeen-resume.pdf";
export const THEME_STORAGE_KEY = "hammad-mubeen-theme";
export const PROFILE_IMAGE = "/images/hammad-mubeen.jpg";
export const SITE_OG_IMAGE = PROFILE_IMAGE;

export const SECTION_IDS = [
  "hero",
  "services",
  "about",
  "work",
  "experience",
  "skills",
  "toolbox",
  "education",
  "contact",
] as const;

export const NAV_ITEMS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] satisfies readonly NavigationItem[];
