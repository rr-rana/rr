import { notFound } from "next/navigation";
import { projects, findProject } from "@/data/projects";
import { CaseStudy } from "@/components/projects";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
const generateMetadata = async ({ params }: Props) => {
  const p = findProject((await params).slug);
  if (!p) notFound();
  return pageMetadata(
    "/projects/" + p.slug,
    p.title,
    p.overview,
    "/work/" + p.slug + "-share.jpg",
  );
};
const ProjectPage = async ({ params }: Props) => {
  const project = findProject((await params).slug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
};
export { generateStaticParams, generateMetadata };
export default ProjectPage;
