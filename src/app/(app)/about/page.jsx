import AboutClient from "./AboutClient";
import { getProfile } from "@/firestore/profile";

export default async function AboutPage() {
  const data = await getProfile(); // direct fetch

  return <AboutClient data={data} />;
}
