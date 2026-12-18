import { ProjectGrid, OtherProjects } from "@/components/projects";
import { projects } from "@/data/projects";
import { Invite } from "@/components/services";
import { PageIntro } from "@/components/common";
import { pageMetadata } from "@/lib/metadata";
const metadata = pageMetadata(
  "/projects",
  "Selected projects",
  "Explore my work on EverLili, AlineMart and Aline Arch Lab, from desktop storefronts to native mobile experiences.",
);
const ProjectsPage = () => (
  <>
    <PageIntro label="Portfolio" title="Selected projects">
      A closer look at the web and mobile products I’ve worked on, the problems
      behind them and the decisions that shaped each build.
    </PageIntro>
    <div className="wrap">
      <ProjectGrid items={projects} />
    </div>
    <OtherProjects />
    <Invite />
  </>
);
export { metadata };
export default ProjectsPage;
