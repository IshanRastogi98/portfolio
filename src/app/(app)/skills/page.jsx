import React from "react";
import { getSkills } from "@/lib/firestore/skills";
import SkillsClient from "./SkillsClient";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/skills"];

export const revalidate = 30;

const SkillsPage = async () => {
  const skillsData = await getSkills();

  // The 'skills' collection in firestore is expected to have a single document
  // with an 'id' of 'categories'. If this is not found, the getSkills
  // function will throw an error, which will be caught by the error.jsx boundary.

  return <SkillsClient skills={skillsData} />;
};

export default SkillsPage;
