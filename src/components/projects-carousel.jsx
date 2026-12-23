import { Carousel } from "./ui/carousel";
import { GlowingEffect } from "./ui/glowing-effect";
import { ProjectDetails, ProjectMedia } from "./project-parts";

/** Option A: swipeable cards, each with a large image banner above its details. */
export default function ProjectsCarousel({ projects }) {
  return (
    <Carousel label="Project showcase">
      {projects.map((project, index) => (
        <article
          key={project.name}
          className="group/card relative flex w-full flex-col gap-3 rounded-2xl border p-2 transition-[background-color,border-color,box-shadow] duration-300 hover:border-neutral-300 hover:bg-accent/60 hover:shadow-lg hover:shadow-black/5 md:p-3 dark:hover:border-neutral-700 dark:hover:shadow-black/40"
        >
          <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} />
          <ProjectMedia src={project.image} className="relative h-44 shrink-0" priority={index === 0} />
          <ProjectDetails project={project} index={index} className="relative px-1 pb-1" />
        </article>
      ))}
    </Carousel>
  );
}
