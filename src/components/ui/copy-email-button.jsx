"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { CustomButton } from "@/components/ui/moving-border";
import { cn } from "@/lib/utils";

/** Primary contact CTA: copies the email address with visual + screen-reader feedback. */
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
      <CustomButton
        type="button"
        onClick={copy}
        title={email}
        aria-label={copied ? "Email copied" : `Copy email address ${email}`}
        borderRadius="1.75rem"
        containerClassName={cn("h-10 w-36 cursor-pointer", className)}
        className={cn(
          "gap-2 border-neutral-200 bg-white text-black dark:border-slate-800 dark:bg-slate-900 dark:text-white",
          copied && "text-emerald-600 dark:text-emerald-400"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "copied" : "copy"}
            initial={{ y: 6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -6, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-2"
          >
            {copied ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Copy className="size-4" aria-hidden="true" />
            )}
            {copied ? "Copied!" : "Copy email"}
          </motion.span>
        </AnimatePresence>
      </CustomButton>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </>
  );
}
