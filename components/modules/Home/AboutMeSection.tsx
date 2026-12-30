"use client";

import {
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Server,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import profileImage from "../../../assets/mahabub.png";
import {
  GlowCard,
  SlideUp,
  StaggerContainer,
  StaggerItem,
} from "../../shared/MotionPrimitives";
import { SpinningText } from "../../ui/spinning-text";

const HIGHLIGHTS = [
  {
    title: "Full Stack Web Development",
    description:
      "End-to-end architecture from responsive UI to production APIs.",
    icon: Layers,
    accent: "text-cyan-400",
  },
  {
    title: "Frontend Engineering",
    description:
      "Next.js, React, TypeScript, Tailwind CSS, shadcn/ui & Redux Toolkit.",
    icon: Code2,
    accent: "text-blue-400",
  },
  {
    title: "Backend & Database Management",
    description:
      "Node.js, Express.js, REST APIs, PostgreSQL, MongoDB & Prisma ORM.",
    icon: Server,
    accent: "text-purple-400",
  },
  {
    title: "Python & AI/ML Learning",
    description:
      "Actively building foundations in Python, AI, and Machine Learning.",
    icon: BrainCircuit,
    accent: "text-emerald-400",
  },
];

const AboutMeSection = () => {
  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Left — Profile Photo with Spinning Text */}
          <SlideUp className="lg:col-span-5 flex justify-center">
            <div className="relative flex-shrink-0 w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full flex items-center justify-center p-2">
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-purple-500/25 blur-2xl" />
              <SpinningText
                reverse
                radius={14}
                duration={14}
                className="absolute inset-0 text-foreground/80 text-lg md:text-xl font-semibold"
              >
                Mahabub • Alam • Full Stack • AI •
              </SpinningText>
              <div className="relative w-[84%] h-[84%] rounded-full overflow-hidden z-10 border-2 border-cyan-500/40 shadow-xl">
                <Image
                  src={profileImage}
                  alt="Mahabub Alam"
                  width={360}
                  height={360}
                  className="object-cover w-full h-full rounded-full"
                  priority
                />
              </div>
            </div>
          </SlideUp>

          {/* Right — Bio & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <SlideUp>
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-cyan-400 mb-3">
                <Sparkles className="size-4" />
                <span>About Me</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-tight">
                Full Stack Developer Expanding Into{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  AI Engineering
                </span>
              </h2>
            </SlideUp>

            <SlideUp delay={0.08}>
              <p className="text-base sm:text-lg lg:text-[19px] leading-relaxed text-muted-foreground">
                I&apos;m Mahabub Alam—a Full Stack Developer and Data Analyst
                passionate about turning complex ideas into clean, scalable web
                applications. With hands-on experience across modern frontend
                frameworks, backend APIs, and relational/NoSQL databases,
                I&apos;m continuously advancing my engineering craft by learning
                Python, Artificial Intelligence, and Machine Learning.
              </p>
            </SlideUp>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.title}>
                    <GlowCard className="p-5 h-full rounded-3xl">
                      <div className="flex items-start gap-3.5">
                        <div className="size-11 rounded-2xl bg-background/70 border border-border/60 flex items-center justify-center shrink-0">
                          <Icon className={`size-5 ${item.accent}`} />
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-[22px] font-bold text-foreground leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-sm sm:text-base text-muted-foreground mt-1.5 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </GlowCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <SlideUp delay={0.14}>
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Database className="size-3.5 text-cyan-400" />
                  <span>Data Structures, Algorithms &amp; OOP</span>
                </span>
                <span>•</span>
                <span>Modern Web Applications</span>
                <span>•</span>
                <span>Continuous Professional Development</span>
              </div>
            </SlideUp>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
