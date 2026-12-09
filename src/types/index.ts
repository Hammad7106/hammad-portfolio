export interface NavigationItem {
  label: string;
  href: string;
}

export interface ContactLink {
  label: string;
  href: string;
  type: "email" | "phone" | "github" | "linkedin" | "resume" | "website";
}

export interface ProfileEducation {
  institution: string;
  degree: string;
}

export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  summary: string;
  coreStrengths: string[];
  contact: {
    email: string;
    linkedin: string;
    github: string;
    resume: string;
  };
  education: ProfileEducation;
}

export interface ExperienceEntry {
  title: string;
  company: string;
  employmentType: string;
  location: string;
  /** Month the role started, as "YYYY-MM". */
  startDate: string;
  /** Month the role ended, as "YYYY-MM"; omit for a current role. */
  endDate?: string;
  summary: string;
  technologies: string[];
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface CareerHighlight {
  label: string;
  value: string;
  description: string;
}

export interface EngineeringImpactItem {
  title: string;
  problem: string;
  approach: string;
  technologies: string[];
  impact: string;
}

export interface GitHubStat {
  label: string;
  value: string;
  description: string;
}

export interface GitHubRepository {
  name: string;
  description: string;
  href: string;
  language?: string;
}

export interface GitHubSectionData {
  profileUrl: string;
  profileLabel: string;
  stats: GitHubStat[];
  contributionTitle: string;
  contributionDescription: string;
  pinnedRepositories: GitHubRepository[];
}

export interface ProfileSnapshotItem {
  label: string;
  value: string;
}

export interface SectionCopy {
  eyebrow?: string;
  title: string;
  description?: string;
}
