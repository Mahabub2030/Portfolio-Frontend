import { notFound } from "next/navigation";
import ProjectDetailsCard from "../../../../components/modules/Project/ProjectDetailsCard";
import {
  getAllProjects,
  getProjectById,
} from "../../../../services/projectServices";
import { IProject } from "../../../../types";

export const generateStaticParams = async () => {
  const { data: projects } = await getAllProjects();
  return (projects || []).map((project: IProject) => ({
    projectSlug: project.slug,
  }));
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ projectSlug: string }>;
}) => {
  const { projectSlug } = await params;
  const { data: project } = await getProjectById(projectSlug);
  return {
    title: project?.title || "Project Details",
    description: project?.description || "Explore project details",
  };
};

const ProjectDetailsPage = async ({
  params,
}: {
  params: Promise<{ projectSlug: string }>;
}) => {
  const { projectSlug } = await params;
  const { data: project } = await getProjectById(projectSlug);

  if (!project) {
    notFound();
  }

  return (
    <div>
      <ProjectDetailsCard project={project} />
    </div>
  );
};

export default ProjectDetailsPage;
