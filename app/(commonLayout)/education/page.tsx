import { Metadata } from "next";
import { Educations } from "../../../components/modules/Home/EudcationG";
import { Experience } from "../../../components/modules/Home/Experience";
import { BorderBeam } from "../../../components/ui/border-beam";
import { Card } from "../../../components/ui/card";

export const metadata: Metadata = {
  title: "Mahabub - Education & Experience | FullStack Developer Portfolio",
  description:
    "Explore Mahabub Alam's academic background and professional experience across data analysis and full-stack software development.",
};

const EducationPage = async () => {
  return (
    <section className="py-16 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-2 mb-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Education &amp; Experience
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg">
            Academic foundations and professional journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
          <Card className="relative w-full overflow-hidden bg-card/65 backdrop-blur-xl border-border/60">
            <Educations />
            <BorderBeam
              duration={6}
              size={400}
              className="from-transparent via-purple-500 to-transparent"
            />
          </Card>

          <Card className="relative w-full overflow-hidden bg-card/65 backdrop-blur-xl border-border/60">
            <Experience />
            <BorderBeam
              duration={6}
              size={400}
              className="from-transparent via-cyan-500 to-transparent"
            />
          </Card>
        </div>
      </div>
    </section>
  );
};

export default EducationPage;
