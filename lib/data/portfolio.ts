import { z } from "zod";
import aiRoadmapJson from "../../data/ai-roadmap.json";
import educationJson from "../../data/education.json";
import experienceJson from "../../data/experience.json";
import profileJson from "../../data/profile.json";
import projectsJson from "../../data/projects.json";
import skillsJson from "../../data/skills.json";
import socialLinksJson from "../../data/social-links.json";
import type {
  EducationItem,
  ExperienceItem,
  PortfolioProject,
  ProfileData,
  RoadmapPhaseData,
  SkillCategoryData,
  SocialLinkItem,
} from "../../types/portfolio";

const portfolioProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  shortDescription: z.string(),
  fullDescription: z.string(),
  category: z.enum([
    "Full Stack",
    "Frontend",
    "Backend",
    "AI & Machine Learning",
  ]),
  status: z.string(),
  featured: z.boolean(),
  image: z.string().nullable(),
  screenshots: z.array(z.string()),
  technologies: z.array(z.string()),
  frontend: z.array(z.string()).nullable(),
  backend: z.array(z.string()).nullable(),
  database: z.array(z.string()).nullable(),
  features: z.array(z.string()),
  challenges: z.string().nullable(),
  solutions: z.string().nullable(),
  githubUrl: z.string().nullable(),
  liveUrl: z.string().nullable(),
  apiUrl: z.string().nullable().optional(),
  architecture: z.string().nullable(),
  projectType: z.string(),
  developmentStatus: z.string(),
  createdAt: z.string().nullable(),
});

const projectsArraySchema = z.array(portfolioProjectSchema);

export function getPortfolioProjects(): PortfolioProject[] {
  const parsed = projectsArraySchema.safeParse(projectsJson);
  if (!parsed.success) {
    console.error("Invalid projects.json data:", parsed.error.flatten());
    return [];
  }
  return parsed.data;
}

export function getPortfolioProjectBySlug(
  slug: string
): PortfolioProject | undefined {
  return getPortfolioProjects().find((project) => project.slug === slug);
}

export function getPortfolioSkills(): SkillCategoryData[] {
  return skillsJson as SkillCategoryData[];
}

export function getAiRoadmap(): RoadmapPhaseData[] {
  return aiRoadmapJson as RoadmapPhaseData[];
}

export function getExperienceData(): ExperienceItem[] {
  return experienceJson as ExperienceItem[];
}

export function getEducationData(): EducationItem[] {
  return educationJson as EducationItem[];
}

export function getProfileData(): ProfileData {
  return profileJson as ProfileData;
}

export function getSocialLinks(): SocialLinkItem[] {
  return socialLinksJson as SocialLinkItem[];
}
