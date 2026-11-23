import { projects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import Reveal from "@/components/shared/Reveal";

const ProjectGrid = ({ limit }: { limit?: number }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
    {projects.slice(0, limit).map((project) => (
      <Reveal key={project.id}>
        <ProjectCard project={project} index={project.id} />
      </Reveal>
    ))}
  </div>
);

export default ProjectGrid;
