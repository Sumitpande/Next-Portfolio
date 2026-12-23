import data from "@/data/index.json";
import ProjectsCarousel from "@/components/projects-carousel";
import ProjectsStack from "@/components/projects-stack";
import ProjectsTabs from "@/components/projects-tabs";
import { DotBackground } from "@/components/DotBackground";

export default function ProjectsPreview() {
  const projects = data.projects.data;
  return (
    <DotBackground>
      <div className="mx-auto flex max-w-[1500px] flex-wrap items-start justify-center gap-10 p-6">
        {[
          ["A · Carousel", ProjectsCarousel],
          ["B · Tabs", ProjectsTabs],
          ["C · Stack", ProjectsStack],
        ].map(([label, Variant]) => (
          <div key={label} className="w-[490px]">
            <h2 className="mb-3 text-xl font-bold text-neutral-700 dark:text-neutral-100">{label}</h2>
            <Variant projects={projects} />
          </div>
        ))}
      </div>
    </DotBackground>
  );
}
