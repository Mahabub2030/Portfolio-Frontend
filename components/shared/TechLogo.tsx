"use client";

import type { ReactNode } from "react";
import { BiLogoPostgresql, BiLogoVisualStudio } from "react-icons/bi";
import { FaBrain, FaChartBar, FaGitAlt, FaGithub, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import {
  SiBun,
  SiCss3,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFramer,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNpm,
  SiNumpy,
  SiPandas,
  SiPostman,
  SiPrisma,
  SiPytorch,
  SiRedis,
  SiRedux,
  SiScikitlearn,
  SiShadcnui,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiZod,
} from "react-icons/si";
import { TbApi, TbSparkles } from "react-icons/tb";

export type SkillStatus = "Experienced" | "Familiar" | "Currently Learning";

export interface TechItem {
  name: string;
  key: string;
  status: SkillStatus;
}

export interface TechCategory {
  id: string;
  title: string;
  description: string;
  items: TechItem[];
}

function GeminiSvg({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C12.4 7.1 16.9 11.6 22 12C16.9 12.4 12.4 16.9 12 22C11.6 16.9 7.1 12.4 2 12C7.1 11.6 11.6 7.1 12 2Z"
        fill="url(#geminiGrad)"
      />
    </svg>
  );
}

function NeonPostgresSvg({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="#00e599" strokeWidth="2" />
      <path d="M8 16V8l8 8V8" stroke="#00e599" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const LOGO_MAP: Record<string, ReactNode> = {
  html5: <SiHtml5 className="text-[#E34F26]" />,
  css3: <SiCss3 className="text-[#1572B6]" />,
  javascript: <SiJavascript className="text-[#F7DF1E]" />,
  typescript: <SiTypescript className="text-[#3178C6]" />,
  react: <FaReact className="text-[#61DAFB]" />,
  nextjs: <SiNextdotjs className="text-foreground" />,
  tailwind: <SiTailwindcss className="text-[#06B6D4]" />,
  shadcn: <SiShadcnui className="text-foreground" />,
  redux: <SiRedux className="text-[#764ABC]" />,
  framer: <SiFramer className="text-[#0055FF]" />,
  nodejs: <FaNodeJs className="text-[#339933]" />,
  express: <SiExpress className="text-foreground" />,
  restapi: <TbApi className="text-cyan-400" />,
  python: <FaPython className="text-[#3776AB]" />,
  fastapi: <SiFastapi className="text-[#009688]" />,
  postgresql: <BiLogoPostgresql className="text-[#4169E1]" />,
  mongodb: <SiMongodb className="text-[#47A248]" />,
  prisma: <SiPrisma className="text-foreground" />,
  mongoose: <SiMongoose className="text-[#880000]" />,
  redis: <SiRedis className="text-[#DC382D]" />,
  neon: <NeonPostgresSvg className="size-6" />,
  git: <FaGitAlt className="text-[#F05032]" />,
  github: <FaGithub className="text-foreground" />,
  vscode: <BiLogoVisualStudio className="text-[#007ACC]" />,
  postman: <SiPostman className="text-[#FF6C37]" />,
  vercel: <SiVercel className="text-foreground" />,
  docker: <SiDocker className="text-[#2496ED]" />,
  npm: <SiNpm className="text-[#CB3837]" />,
  bun: <SiBun className="text-[#FBF0DF]" />,
  ai: <FaBrain className="text-purple-400" />,
  ml: <FaBrain className="text-cyan-400" />,
  numpy: <SiNumpy className="text-[#013243] dark:text-[#4DABCF]" />,
  pandas: <SiPandas className="text-[#150458] dark:text-[#E70488]" />,
  matplotlib: <FaChartBar className="text-[#11557C] dark:text-[#38bdf8]" />,
  scikitlearn: <SiScikitlearn className="text-[#F7931E]" />,
  tensorflow: <SiTensorflow className="text-[#FF6F00]" />,
  pytorch: <SiPytorch className="text-[#EE4C2C]" />,
  genai: <TbSparkles className="text-purple-400" />,
  gemini: <GeminiSvg className="size-6" />,
  jwt: <SiJsonwebtokens className="text-[#FB015B]" />,
  zod: <SiZod className="text-[#3E67B1]" />,
};

export function TechLogo({
  techKey,
  name,
  className = "text-2xl",
}: {
  techKey?: string;
  name: string;
  className?: string;
}) {
  const normalized = (techKey || name)
    .toLowerCase()
    .replace(/\.js/g, "")
    .replace(/[^a-z0-9]/g, "");

  const aliasMap: Record<string, string> = {
    reactjs: "react",
    nextjs: "nextjs",
    tailwindcss: "tailwind",
    shadcnui: "shadcn",
    reduxtoolkit: "redux",
    framermotion: "framer",
    nodejs: "nodejs",
    expressjs: "express",
    prismaorm: "prisma",
    neonpostgresql: "neon",
    artificialintelligence: "ai",
    machinelearning: "ml",
    scikitlearn: "scikitlearn",
    generativeai: "genai",
    googlegeminiapi: "gemini",
    geminiapi: "gemini",
    postgres: "postgresql",
    mongo: "mongodb",
  };

  const resolvedKey = aliasMap[normalized] || normalized;
  const icon = LOGO_MAP[resolvedKey];

  if (!icon) {
    return (
      <span className="text-xs font-bold tracking-tight text-cyan-500">
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return <span className={`inline-flex items-center justify-center ${className}`}>{icon}</span>;
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Modern, accessible, and responsive web interfaces.",
    items: [
      { name: "HTML5", key: "html5", status: "Experienced" },
      { name: "CSS3", key: "css3", status: "Experienced" },
      { name: "JavaScript", key: "javascript", status: "Experienced" },
      { name: "TypeScript", key: "typescript", status: "Experienced" },
      { name: "React.js", key: "react", status: "Experienced" },
      { name: "Next.js", key: "nextjs", status: "Experienced" },
      { name: "Tailwind CSS", key: "tailwind", status: "Experienced" },
      { name: "shadcn/ui", key: "shadcn", status: "Experienced" },
      { name: "Redux Toolkit", key: "redux", status: "Experienced" },
      { name: "Framer Motion", key: "framer", status: "Familiar" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Scalable REST APIs, authentication, and server architecture.",
    items: [
      { name: "Node.js", key: "nodejs", status: "Experienced" },
      { name: "Express.js", key: "express", status: "Experienced" },
      { name: "REST API", key: "restapi", status: "Experienced" },
      { name: "Python", key: "python", status: "Currently Learning" },
      { name: "FastAPI", key: "fastapi", status: "Currently Learning" },
    ],
  },
  {
    id: "database",
    title: "Database & ORM",
    description: "Relational & NoSQL data modeling, caching, and queries.",
    items: [
      { name: "PostgreSQL", key: "postgresql", status: "Experienced" },
      { name: "MongoDB", key: "mongodb", status: "Experienced" },
      { name: "Prisma ORM", key: "prisma", status: "Experienced" },
      { name: "Mongoose", key: "mongoose", status: "Experienced" },
      { name: "Redis", key: "redis", status: "Familiar" },
      { name: "Neon PostgreSQL", key: "neon", status: "Familiar" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Version control, containers, testing, and cloud deployment.",
    items: [
      { name: "Git", key: "git", status: "Experienced" },
      { name: "GitHub", key: "github", status: "Experienced" },
      { name: "VS Code", key: "vscode", status: "Experienced" },
      { name: "Postman", key: "postman", status: "Experienced" },
      { name: "Vercel", key: "vercel", status: "Experienced" },
      { name: "Docker", key: "docker", status: "Familiar" },
      { name: "npm", key: "npm", status: "Experienced" },
      { name: "Bun", key: "bun", status: "Familiar" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Actively building foundations in Python, ML, and Generative AI.",
    items: [
      { name: "Python", key: "python", status: "Currently Learning" },
      { name: "Artificial Intelligence", key: "ai", status: "Currently Learning" },
      { name: "Machine Learning", key: "ml", status: "Currently Learning" },
      { name: "NumPy", key: "numpy", status: "Currently Learning" },
      { name: "Pandas", key: "pandas", status: "Currently Learning" },
      { name: "Matplotlib", key: "matplotlib", status: "Currently Learning" },
      { name: "Scikit-learn", key: "scikitlearn", status: "Currently Learning" },
      { name: "TensorFlow", key: "tensorflow", status: "Currently Learning" },
      { name: "PyTorch", key: "pytorch", status: "Currently Learning" },
      { name: "Generative AI", key: "genai", status: "Currently Learning" },
      { name: "Google Gemini API", key: "gemini", status: "Familiar" },
    ],
  },
];

export const MARQUEE_TECHS: TechItem[] = [
  ...TECH_CATEGORIES[0].items,
  ...TECH_CATEGORIES[1].items,
  ...TECH_CATEGORIES[2].items,
  ...TECH_CATEGORIES[3].items,
  ...TECH_CATEGORIES[4].items.slice(0, 5),
];
