import { getSkills } from "@/firestore/skills";
import SkillsForm from "./SkillsForm";

export default async function SkillsPage() {
  const skills = await getSkills();

  return (
    <section className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold">Skills</h1>
        <p className="text-sm text-zinc-500">
          Manage skill categories and technologies
        </p>
      </header>

      <SkillsForm skillsFetched={skills.categories} />
    </section>
  );
}
