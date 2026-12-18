import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/data/site";
const sitemap = (): MetadataRoute.Sitemap =>
  [
    "/",
    "/about",
    "/projects",
    "/services",
    "/contact",
    ...projects.map((p) => "/projects/" + p.slug),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
export default sitemap;
