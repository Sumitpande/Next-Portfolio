import { GlowingEffect } from "@/components/ui/glowing-effect";
import { Reveal } from "@/components/ui/reveal";
import { ExpandableList } from "@/components/ui/expandable-list";
import data from "@/data/index.json";
import { ExternalLink } from "lucide-react";

const ExperienceItem = ({ duration, title, description, company, companyPage }) => {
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
          <div className="relative flex flex-1 flex-col gap-2 @md:flex-row @md:justify-between @md:gap-4">
            <p className="shrink-0 p-1 text-sm text-gray-500 text-nowrap @md:text-base @md:text-inherit dark:text-neutral-400">
              {duration}
            </p>
            <div className="min-w-0 space-y-3">
              <div className="flex flex-col justify-between">
                <h3 className="-tracking-4 pt-0.5 font-sans font-semibold text-balance text-gray-900 dark:text-white">
                  {title}
                </h3>
                <a
                  href={companyPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-gray-800 dark:text-neutral-300 dark:hover:text-neutral-100"
                >
                  {company}
                  <ExternalLink
                    className="inline-block mb-1 ml-1"
                    size={14}
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>

              <ExpandableList
                items={description}
                className="font-sans text-sm/[1.125rem] text-black md:text-base/[1.375rem] dark:text-neutral-400"
              />
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
};

export default function Experience() {
  return (
    <ul className="flex flex-col gap-4">
      {data.experience.data.map((item, index) => (
        <ExperienceItem
          key={index}
          duration={item.duration}
          title={item.title}
          description={item.description}
          company={item.company}
          companyPage={item.companyPage}
        />
      ))}
    </ul>
  );
}
