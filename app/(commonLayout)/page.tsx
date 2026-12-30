import { Metadata } from "next";
import AboutMeSection from "../../components/modules/Home/AboutMeSection";
import AiJourneySection from "../../components/modules/Home/AiJourneySection";
import BannerSection from "../../components/modules/Home/BannerSection";
import { CvSection } from "../../components/modules/Home/CvSection";
import { Educations } from "../../components/modules/Home/EudcationG";
import { Experience } from "../../components/modules/Home/Experience";
import RecentProject from "../../components/modules/Home/RecentProject";
import SkillSection from "../../components/modules/Home/SkillSection";
import { DynamicProjectShowcase } from "../../components/modules/Project/DynamicProjectShowcase";
import Contact from "../../components/modules/contact/Contact";
import { BorderBeam } from "../../components/ui/border-beam";
import { Card } from "../../components/ui/card";
import { getPortfolioProjects } from "../../lib/data/portfolio";

export const metadata: Metadata = {
  title: "Mahabub Alam | Full Stack Developer & AI Engineer in Progress",
  description:
    "Portfolio of Mahabub Alam — Full Stack Developer specializing in Next.js, React, TypeScript, Node.js, Express.js, Prisma, and PostgreSQL, actively learning Python, AI, and Machine Learning.",
};

const HomePage = async () => {
  const projects = getPortfolioProjects();

  return (
    <div className="relative">
      <BannerSection />
      <AboutMeSection />
      <SkillSection />
      <AiJourneySection />

      {/* Dynamic JSON-Driven Project Showcase */}
      <RecentProject />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <DynamicProjectShowcase projects={projects} />
      </div>

      {/* Experience & Education Section */}
      <section
        id="experience"
        className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto"
      >
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight">
            Experience &amp;{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-base sm:text-lg lg:text-[19px] leading-relaxed">
            Professional experience in data operations and academic foundation
            in Computer Science.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          <Card className="relative w-full overflow-hidden rounded-3xl bg-card/65 backdrop-blur-xl border-border/60">
            <Experience />
            <BorderBeam
              duration={6}
              size={400}
              className="from-transparent via-cyan-500 to-transparent"
            />
          </Card>
          <Card className="relative w-full overflow-hidden rounded-3xl bg-card/65 backdrop-blur-xl border-border/60">
            <Educations />
            <BorderBeam
              duration={6}
              size={400}
              className="from-transparent via-purple-500 to-transparent"
            />
          </Card>
        </div>
      </section>

      <CvSection />
      <Contact />
    </div>
  );
};

export default HomePage;
