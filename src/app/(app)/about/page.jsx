import AboutClient from "./AboutClient";
import { getAboutSpecificData } from "@/lib/firestore/profile";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/about"];

export const revalidate = 30;

export default async function AboutPage() {
  const data = await getAboutSpecificData(); // direct fetch
  return <AboutClient data={data} />;
}