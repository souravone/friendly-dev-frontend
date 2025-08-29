import type { Project } from "~/types";
import ProjectCard from "./ProjectCard";

type FeaturedProjectsProps = {
  projects: Project[];
  count: number;
};

function FeaturedProjects({ projects, count = 4 }: FeaturedProjectsProps) {
  // const featured = projects
  //   .filter((project) => project.featured)
  //   .slice(0, count);
  if (projects.length === 0) return null;

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-gray-200">
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </h2>
    </section>
  );
}

export default FeaturedProjects;
