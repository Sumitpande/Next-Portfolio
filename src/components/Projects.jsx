import { Eye, SquareTerminal } from "lucide-react";
import { Badge } from "./ui/badge";
import { GlowingEffect } from "./ui/glowing-effect";
import { Reveal } from "./ui/reveal";
import { ExpandableList } from "./ui/expandable-list";
import { Button } from "./ui/button";
import data from "@/data/index.json";

const ProjectItem = ({ image, tags, title, summary, description, link, live }) => {
  return (
    <Reveal as="li" className="list-none @container">
      <article className="group/card relative h-full rounded-2xl border p-2 transition-[background-color,border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:border-neutral-300 hover:bg-accent/60 hover:shadow-lg hover:shadow-black/5 motion-reduce:hover:translate-y-0 md:rounded-3xl md:p-3 dark:hover:border-neutral-700 dark:hover:shadow-black/40">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
        <div className="relative flex h-full flex-col gap-6 overflow-hidden p-3 md:p-1">
          <div className="relative flex flex-1 flex-col gap-4 @md:flex-row @md:justify-between">
            <div className="shrink-0 p-1 @md:w-36">{image}</div>
            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="-tracking-4 pt-0.5 font-sans font-semibold text-balance text-gray-900 dark:text-white">
                  {title}
                </h3>
                <div className="flex gap-2">
                  {live && (
                    <Button asChild variant="outline" className="rounded-full">
                      <a
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title} live demo (opens in a new tab)`}
                        data-cursor="label"
                        data-cursor-label="view"
                      >
                        <Eye aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                  <Button asChild variant="outline" className="rounded-full">
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${title} source code (opens in a new tab)`}
                      data-cursor="label"
                      data-cursor-label="</>"
                    >
                      <SquareTerminal aria-hidden="true" /> Code
                    </a>
                  </Button>
                </div>
              </div>

              {summary && (
                <p className="font-sans text-sm/[1.125rem] font-medium text-neutral-800 md:text-base/[1.375rem] dark:text-neutral-200">
                  {summary}
                </p>
              )}

              <ExpandableList
                items={description}
                className="font-sans text-sm/[1.125rem] text-black md:text-base/[1.375rem] dark:text-neutral-400"
              />

              <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                {tags.map((tag, index) => (
                  <li key={index}>
                    <Badge variant="secondary">{tag}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
};

export default function Projects() {
  return (
    <ul className="flex flex-col gap-4">
      {data.projects.data.map((item, index) => (
        <ProjectItem
          key={index}
          image={
            <img
              src={item.image}
              width={160}
              height={160}
              loading="lazy"
              decoding="async"
              className="mx-auto max-h-32 w-auto object-contain transition-transform duration-500 ease-out group-hover/card:scale-105 motion-reduce:group-hover/card:scale-100 @md:max-h-40 @md:w-full"
              alt=""
            />
          }
          tags={item.tags}
          title={item.name}
          summary={item.summary}
          link={item.link}
          live={item.live}
          description={item.description}
        />
      ))}
    </ul>
  );
}
