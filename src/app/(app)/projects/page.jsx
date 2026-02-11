import { getProjects } from "@/lib/firestore/projects";
import ProjectsClient from "./ProjectsClient";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/projects"];

export const revalidate = 30;

export default async function ProjectsPage() {
  const projects = await getProjects();

  return <ProjectsClient projects={projects} />;
}