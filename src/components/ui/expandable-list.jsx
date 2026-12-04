"use client";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Bullet list that shows the first `limit` items and expands to reveal the rest. */
export function ExpandableList({ items, limit = 3, className }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const visible = items.slice(0, limit);
  const hidden = items.slice(limit);

  return (
    <div>
      <ul id={listId} className={cn("ml-5 list-disc", className)}>
        {visible.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
        <AnimatePresence initial={false}>
          {expanded &&
            hidden.map((point, idx) => (
              <motion.li
                key={`more-${idx}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
              >
                {/* Height animates on an inner wrapper so overflow clipping doesn't hide the bullet. */}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1], delay: idx * 0.03 }}
                  className="overflow-hidden"
                >
                  {point}
                </motion.div>
              </motion.li>
            ))}
        </AnimatePresence>
      </ul>

      {hidden.length > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls={listId}
          className="mt-2 inline-flex items-center gap-1 rounded-md text-sm font-medium text-gray-600 outline-none transition-colors hover:text-gray-900 focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          {expanded ? "Show less" : `Show ${hidden.length} more`}
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-4 transition-transform duration-200",
              expanded && "rotate-180"
            )}
          />
        </button>
      )}
    </div>
  );
}
