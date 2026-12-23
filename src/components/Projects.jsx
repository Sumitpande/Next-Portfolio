import data from "@/data/index.json";
import { Reveal } from "./ui/reveal";
import ProjectsCarousel from "./projects-carousel";
// Alternative layouts: ./projects-tabs and ./projects-stack (compare at /projects-preview).

export default function Projects() {
  return (
    <Reveal>
      <ProjectsCarousel projects={data.projects.data} />
    </Reveal>
  );
}
