import { getProjects } from "@/firestore/projects";
import React from "react";
import ProjectsClient from "./ProjectsClient";

const page = async () => {
  const projectsFetched = await getProjects();
  return (
    <>
      <ProjectsClient projectsFetched={projectsFetched} />
    </>
  );
};

export default page;
