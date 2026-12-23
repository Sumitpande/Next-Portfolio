import { GlowingEffect } from "./ui/glowing-effect";
import { Reveal } from "./ui/reveal";
import { ProjectDetails, ProjectMedia } from "./project-parts";

/** Option C: every project visible in a vertical list, large image banner on each card. */
export default function ProjectsStack({ projects }) {
  return (
    <ul className="flex flex-col gap-4">
      {projects.map((project, index) => (
        <Reveal as="li" key={project.name} className="list-none">
          <article className="group/card relative flex flex-col gap-3 rounded-2xl border p-2 transition-[background-color,border-color,box-shadow] duration-300 hover:border-neutral-300 hover:bg-accent/60 hover:shadow-lg hover:shadow-black/5 md:p-3 dark:hover:border-neutral-700 dark:hover:shadow-black/40">
            <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} />
            <ProjectMedia src={project.image} className="relative h-44 shrink-0" />
            <ProjectDetails project={project} index={index} className="relative px-1 pb-1" />
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
