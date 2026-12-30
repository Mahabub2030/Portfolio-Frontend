export type ProjectCategory = "Full Stack" | "Frontend" | "Backend" | "AI & Machine Learning";

export interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  status: string;
  featured: boolean;
  image: string | null;
  screenshots: string[];
  technologies: string[];
  frontend: string[] | null;
  backend: string[] | null;
  database: string[] | null;
  features: string[];
  challenges: string | null;
  solutions: string | null;
  githubUrl: string | null;
  liveUrl: string | null;
  apiUrl?: string | null;
  architecture: string | null;
  projectType: string;
  developmentStatus: string;
  createdAt: string | null;
}

export type SkillStatus = "Experienced" | "Familiar" | "Currently Learning";

export interface SkillItemData {
  name: string;
  key: string;
  status: SkillStatus;
}

export interface SkillCategoryData {
  id: string;
  title: string;
  description: string;
  items: SkillItemData[];
}

export interface RoadmapPhaseData {
  phase: string;
  title: string;
  status: "Currently Learning" | "Planned";
  icon: "code" | "cpu" | "chart" | "brain" | "layers" | "bot" | "rocket";
  topics: string[];
}

export interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  role: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface ProfileData {
  name: string;
  mainTitle: string;
  badge: string;
  rotatingTitles: string[];
  introduction: string;
  specializations: string[];
  resumeUrl: string;
  email: string;
  phone: string;
  location: string;
}

export interface SocialLinkItem {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "mail";
}
