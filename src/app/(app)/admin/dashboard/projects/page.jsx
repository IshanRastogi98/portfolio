import { getProjects } from "@/lib/firestore/projects";
import ProjectsClient from "./ProjectsClient";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/admin/dashboard/projects"];

export const dynamic = "force-dynamic";

export default async function Page() {
  const projectsFetched = await getProjects();

  return (
    <div className="min-h-screen bg-[#0b0d12] text-white">
      {/* Ambient Glow background for Dashboard context */}
      <div className="pointer-events-none fixed -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[150px]" />
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {console.log("projectsFetched", projectsFetched)}
        <ProjectsClient projectsFetched={projectsFetched} />
      </section>
    </div>
  );
}
