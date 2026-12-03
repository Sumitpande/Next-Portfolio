"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/** Copies an email address to the clipboard with brief visual + screen-reader feedback. */
export function CopyEmailButton({ email, className }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard API unavailable (e.g. insecure context): fall back to a prompt.
      window.prompt("Copy email address:", email);
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copied" : `Copy email address ${email}`}
        title={copied ? "Copied!" : "Copy email"}
        className={cn(
          "relative flex size-10 items-center justify-center rounded-full border text-gray-500 outline-none transition-colors hover:bg-accent hover:text-gray-900 focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:text-neutral-400 dark:hover:text-neutral-100",
          copied && "text-emerald-600 dark:text-emerald-400",
          className
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "check" : "copy"}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </>
  );
}
