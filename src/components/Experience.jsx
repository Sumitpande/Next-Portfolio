import { Reveal } from "@/components/ui/reveal";
import data from "@/data/index.json";
import { ArrowUpRight } from "lucide-react";

const ExperienceItem = ({ duration, title, company, companyPage, isLast }) => {
  const current = /present/i.test(duration);

  return (
    <Reveal as="li" className="relative list-none pl-8">
      {/* Timeline rail + node */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute top-5 bottom-[-1.25rem] left-[0.4375rem] w-px bg-neutral-200 dark:bg-neutral-800"
        />
      )}
      <span aria-hidden="true" className="absolute top-1.5 left-0 flex size-4 items-center justify-center">
        {current && (
          <span className="absolute inline-flex size-full rounded-full bg-emerald-500/40 motion-safe:animate-ping" />
        )}
        <span
          className={
            current
              ? "relative size-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15"
              : "relative size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-600"
          }
        />
      </span>

      <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="min-w-0">
          <h3 className="font-semibold text-balance text-gray-900 dark:text-white">{title}</h3>
          <a
            href={companyPage}
            target="_blank"
            rel="noopener noreferrer"
            className="group/company inline-flex items-center gap-0.5 rounded text-gray-600 transition-colors hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            {company}
            <ArrowUpRight
              className="size-3.5 transition-transform duration-200 group-hover/company:translate-x-0.5 group-hover/company:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <p className="shrink-0 font-mono text-xs tracking-tight text-nowrap text-gray-500 sm:text-sm dark:text-neutral-500">
          {duration}
        </p>
      </div>
    </Reveal>
  );
};

export default function Experience() {
  const jobs = data.experience.data;
  return (
    <ol className="flex flex-col gap-6 pt-1">
      {jobs.map((item, index) => (
        <ExperienceItem
          key={index}
          duration={item.duration}
          title={item.title}
          company={item.company}
          companyPage={item.companyPage}
          isLast={index === jobs.length - 1}
        />
      ))}
    </ol>
  );
}
