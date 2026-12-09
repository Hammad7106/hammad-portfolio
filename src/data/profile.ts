import type { ProfileData } from "@/types";
import {
  RESUME_PATH,
  SITE_EMAIL,
  SITE_GITHUB,
  SITE_LINKEDIN,
  SITE_TAGLINE,
} from "@/utils/constants";

export const profile: ProfileData = {
  name: "Hammad Mubeen",
  role: "Full Stack Software Engineer",
  tagline: SITE_TAGLINE,
  summary:
    "Full Stack Engineer with 5+ years of experience designing, developing, and maintaining scalable backend applications and cloud-hosted systems. Experienced in optimizing application performance, implementing secure access control, and automating business workflows with a focus on maintainable code, system reliability, and production-ready solutions.",
  coreStrengths: [
    "Full Stack Engineering",
    "Backend & APIs",
    "Microservice Architecture",
    "AI / RAG Pipelines",
    "Cloud & DevOps",
    "Secure Access Control",
  ],
  contact: {
    email: SITE_EMAIL,
    linkedin: SITE_LINKEDIN,
    github: SITE_GITHUB,
    resume: RESUME_PATH,
  },
  education: {
    institution: "Lahore Garrison University",
    degree: "Bachelors in Computer Science",
  },
};
