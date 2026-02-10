import AboutClient from "./AboutClient";
import { getAboutSpecificData } from "@/lib/firestore/profile";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/about"];

export default async function AboutPage() {
  const data = await getAboutSpecificData(); // direct fetch
  return <AboutClient data={data} />;
}
