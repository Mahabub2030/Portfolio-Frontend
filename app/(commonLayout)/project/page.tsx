import { Metadata } from "next";
import { ProjectCatalog } from "../../../components/modules/Project/ProjectCatalog";
import { getAllProjects } from "../../../services/projectServices";

export const metadata: Metadata = {
  title: "Mahabub - Projects | FullStack Developer Portfolio",
  description:
    "Welcome to Mahabub's portfolio. Explore projects, blogs, and professional profile built with React, Next.js, and TypeScript.",
};

const ProjectPage = async () => {
  const { data: projectData } = await getAllProjects();
  return (
    <div className="py-12 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <h1 className="text-2xl md:text-3xl font-semibold text-center mb-2">
        All Projects
      </h1>
      <div className="flex justify-center mb-8">
        <div className="flex flex-col gap-1">
          <div className="w-24 h-[3px] bg-cyan-500 rounded-full ml-10"></div>
          <div className="w-16 h-[3px] bg-purple-500 rounded-full ml-16"></div>
        </div>
      </div>
      <ProjectCatalog projects={projectData ?? []} />
    </div>
  );
};

export default ProjectPage;
