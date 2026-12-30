"use client";

import { BiLogoPostgresql } from "react-icons/bi";
import { DiJavascript1 } from "react-icons/di";
import { FaAws, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import { GrGraphQl } from "react-icons/gr";
import {
  SiDocker,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiPrisma,
  SiRedux,
  SiTypescript,
} from "react-icons/si";
import { OrbitingCircles } from "../../ui/orbiting-circles";

function OrbitNode({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      title={label}
      className="flex size-full items-center justify-center rounded-2xl border border-border/70 bg-card/85 backdrop-blur-xl shadow-[0_0_20px_-4px_rgba(56,189,248,0.35)] hover:border-cyan-400/80 hover:scale-110 transition-all duration-200 p-2"
    >
      {children}
    </div>
  );
}

const OrbitSkillsCircle = () => {
  return (
    <div className="relative flex h-[380px] sm:h-[440px] lg:h-[520px] w-full flex-col items-center justify-center overflow-hidden">
      {/* Ambient Cosmic Glow Behind Orbit */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-72 sm:size-88 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22)_0%,rgba(139,92,246,0.18)_45%,transparent_72%)] blur-2xl animate-pulse-slow"
      />

      {/* Concentric Glowing Orbital Track Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-[210px] sm:size-[230px] rounded-full border border-dashed border-cyan-500/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-[330px] sm:size-[360px] rounded-full border border-purple-500/30 shadow-[0_0_40px_-10px_rgba(168,85,247,0.25)]"
      />

      {/* Futuristic Rotating AI Core Hub */}
      <div className="relative z-10 flex size-28 sm:size-32 items-center justify-center rounded-full p-[2px] overflow-hidden shadow-[0_0_36px_-6px_rgba(56,189,248,0.55)]">
        <div
          aria-hidden="true"
          className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,rgba(34,211,238,0.9),rgba(59,130,246,0.9),rgba(168,85,247,0.9),rgba(34,211,238,0.9))] animate-spin-slow"
        />
        <div className="relative flex size-full flex-col items-center justify-center rounded-full bg-background/90 dark:bg-slate-950/90 backdrop-blur-xl text-center">
          <span className="text-lg sm:text-xl font-extrabold tracking-widest bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            SKILLS
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">
            Stack • AI
          </span>
        </div>
      </div>

      {/* Outer Orbit */}
      <OrbitingCircles iconSize={46} radius={165} speed={0.75} path={false}>
        <OrbitNode label="JavaScript">
          <DiJavascript1 className="text-yellow-400 text-2xl" />
        </OrbitNode>
        <OrbitNode label="React.js">
          <FaReact className="text-cyan-400 text-2xl" />
        </OrbitNode>
        <OrbitNode label="Next.js">
          <SiNextdotjs className="text-foreground text-2xl" />
        </OrbitNode>
        <OrbitNode label="Express.js">
          <SiExpress className="text-emerald-400 text-2xl" />
        </OrbitNode>
        <OrbitNode label="MongoDB">
          <SiMongodb className="text-green-500 text-2xl" />
        </OrbitNode>
        <OrbitNode label="Docker">
          <SiDocker className="text-sky-400 text-2xl" />
        </OrbitNode>
        <OrbitNode label="Python (Learning)">
          <FaPython className="text-[#3776AB] text-2xl" />
        </OrbitNode>
      </OrbitingCircles>

      {/* Inner Orbit */}
      <OrbitingCircles
        iconSize={40}
        radius={105}
        speed={1.1}
        reverse
        path={false}
      >
        <OrbitNode label="Prisma ORM">
          <SiPrisma className="text-orange-500 text-xl" />
        </OrbitNode>
        <OrbitNode label="TypeScript">
          <SiTypescript className="text-blue-500 text-xl" />
        </OrbitNode>
        <OrbitNode label="PostgreSQL">
          <BiLogoPostgresql className="text-blue-500 text-xl" />
        </OrbitNode>
        <OrbitNode label="Redux Toolkit">
          <SiRedux className="text-purple-500 text-xl" />
        </OrbitNode>
        <OrbitNode label="AWS">
          <FaAws className="text-amber-400 text-xl" />
        </OrbitNode>
        <OrbitNode label="GraphQL">
          <GrGraphQl className="text-pink-400 text-xl" />
        </OrbitNode>
        <OrbitNode label="Node.js">
          <FaNodeJs className="text-green-500 text-xl" />
        </OrbitNode>
      </OrbitingCircles>
    </div>
  );
};

export default OrbitSkillsCircle;
