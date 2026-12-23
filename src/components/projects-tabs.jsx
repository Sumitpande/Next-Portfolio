"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { GlowingEffect } from "./ui/glowing-effect";
import { ProjectDetails, ProjectMedia } from "./project-parts";
import { cn } from "@/lib/utils";

/** Option B: thumbnail tabs on top, one large detail panel below. Scales to many projects. */
export default function ProjectsTabs({ projects }) {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef([]);
  const project = projects[selected];

  const select = (index) => {
    const next = (index + projects.length) % projects.length;
    setSelected(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select(selected + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      select(selected - 1);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {projects.length > 1 && (
        <div
          role="tablist"
          aria-label="Projects"
          onKeyDown={onKeyDown}
          className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((item, index) => {
            const isActive = index === selected;
            return (
              <button
                key={item.name}
                ref={(el) => (tabRefs.current[index] = el)}
                role="tab"
                id={`project-tab-${index}`}
                aria-selected={isActive}
                aria-controls="project-panel"
                tabIndex={isActive ? 0 : -1}
                type="button"
                onClick={() => setSelected(index)}
                className={cn(
                  "flex min-w-0 shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-left outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  isActive
                    ? "border-neutral-400 bg-accent dark:border-neutral-500"
                    : "opacity-70 hover:bg-accent/60 hover:opacity-100"
                )}
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-xs tracking-widest text-neutral-500"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-sans text-sm font-medium whitespace-nowrap text-gray-900 dark:text-white">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <article
        role="tabpanel"
        id="project-panel"
        aria-labelledby={`project-tab-${selected}`}
        className="group/card relative rounded-2xl border p-2 md:p-3"
      >
        <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative flex flex-col gap-3"
          >
            <ProjectMedia src={project.image} className="h-52" priority />
            <ProjectDetails project={project} index={selected} className="px-1 pb-1" />
          </motion.div>
        </AnimatePresence>
      </article>
    </div>
  );
}
