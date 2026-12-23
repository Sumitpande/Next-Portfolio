import { Eye, SquareTerminal } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExpandableList } from "./ui/expandable-list";
import { cn } from "@/lib/utils";

/** Image stage: the artwork is contained (never cropped) and padded inside a tinted tile. */
export function ProjectMedia({ src, className, priority = false }) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-xl border bg-linear-to-br from-muted/80 to-muted/30",
        className
      )}
    >
      <img
        src={src}
        alt=""
        width={480}
        height={240}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className="size-full object-contain p-4 transition-transform duration-500 ease-out group-hover/card:scale-105 motion-reduce:group-hover/card:scale-100"
      />
    </div>
  );
}

export function ProjectLinks({ title, link, live }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button asChild variant="outline" size="sm" className="rounded-full">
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
      {live && (
        <Button asChild variant="outline" size="sm" className="rounded-full">
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} live demo (opens in a new tab)`}
            data-cursor="label"
            data-cursor-label="view"
          >
            <Eye aria-hidden="true" /> Live demo
          </a>
        </Button>
      )}
    </div>
  );
}

export function ProjectTags({ tags }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
      {tags.map((tag) => (
        <li key={tag}>
          <Badge variant="secondary">{tag}</Badge>
        </li>
      ))}
    </ul>
  );
}

/** Text content of a project: title, summary, highlights, stack and links. */
export function ProjectDetails({ project, index, className }) {
  const { name, summary, description, tags, link, live } = project;
  return (
    <div className={cn("flex flex-1 flex-col gap-3", className)}>
      <div>
        <span aria-hidden="true" className="font-mono text-xs tracking-widest text-neutral-500">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="-tracking-4 font-sans text-lg/6 font-semibold text-balance text-gray-900 dark:text-white">
          {name}
        </h3>
      </div>
      {summary && (
        <p className="font-sans text-sm/[1.125rem] font-medium text-neutral-800 dark:text-neutral-200">
          {summary}
        </p>
      )}
      <ExpandableList
        items={description}
        limit={2}
        className="font-sans text-sm/[1.125rem] text-black dark:text-neutral-400"
      />
      <div className="mt-auto flex flex-col gap-3 pt-1">
        <ProjectTags tags={tags} />
        <ProjectLinks title={name} link={link} live={live} />
      </div>
    </div>
  );
}
