import { getSkills } from "@/lib/firestore/skills";
import SkillsForm from "./SkillsForm";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/admin/dashboard/skills"];

export const dynamic = "force-dynamic";

export default async function SkillsPage() {
  const skills = await getSkills();

  return (
    <div className="min-h-screen bg-[#0b0d12] text-white">
      {/* Ambient Glow background for Dashboard context */}
      <div className="pointer-events-none fixed -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[150px]" />
      <div className="pointer-events-none fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-indigo-600/5 blur-[120px]" />

      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <SkillsForm skillsFetched={skills} />
      </section>
    </div>
  );
}
