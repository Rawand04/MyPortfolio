import ProjectGrid from "../pages-sections/home/ProjectGrid";
import PageHeader from "@/components/shared/PageHeader";
import { projectsPage } from "@/lib/content";

const Projects = () => (
  <div>
    <PageHeader content={projectsPage} />
    <ProjectGrid />
  </div>
);

export default Projects;
