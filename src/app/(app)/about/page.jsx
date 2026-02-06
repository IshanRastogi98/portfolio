import AboutClient from "./AboutClient";
import { getAboutSpecificData } from "@/lib/firestore/profile";

export default async function AboutPage() {
  const data = await getAboutSpecificData(); // direct fetch
  return <AboutClient data={data} />;
}
