import { getProjects } from "@/lib/firestore/projects";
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
