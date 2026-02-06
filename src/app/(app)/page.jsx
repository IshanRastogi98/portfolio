import { getHomeSpecificData, getProfile } from "@/lib/firestore/profile";
import HomeClient from "./HomeClient";

export default async function AboutPage() {
  let data;
  try {
    data = await getHomeSpecificData(); // direct fetch
    if (process.env.NODE_ENV === "development")
      console.log("[Home page data fetch]", data);
    const tech_footprints = Array.from(
      new Set(data?.experience?.flatMap((e) => e.tech_stack) || [])
    ).sort();
    data.tech_footprints = tech_footprints;
  } catch (error) {
    if (process.env.NODE_ENV === "development")
      console.log("[Home page data fetch error]", error);
    // redirect to error page
    // throw new Error("Something went wrong! Please try again later.");
  }

  return <HomeClient data={data} />;
}
