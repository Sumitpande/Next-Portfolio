"use client";
import { motion } from "motion/react";
import { FileText, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FlipWords } from "@/components/ui/flip-words";
import { CustomButton } from "@/components/ui/moving-border";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { revealEase } from "@/components/ui/reveal";
import data from "@/data/index.json";
import { footerText } from "@/lib/site";
import { VisitCounter } from "@/components/VisitCounter";

const words = ["Developer", "Software Engineer"];

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: revealEase } },
};

/** Sticky intro column. `socials` is passed in so it can stay a server component. */
export default function Hero({ socials }) {
  return (
    <motion.header
      variants={heroContainer}
      initial="hidden"
      animate="show"
      className="z-10 flex flex-col gap-1 lg:sticky lg:top-24 lg:min-h-[calc(100dvh-7rem)] lg:self-start"
    >
      <motion.h1
        variants={heroItem}
        className="text-4xl text-nowrap font-bold tracking-tight text-slate-800 dark:text-slate-200 sm:text-5xl"
      >
        {data.name}
      </motion.h1>
      <motion.div
        variants={heroItem}
        className="mt-1 text-lg text-nowrap font-medium tracking-tight text-slate-700 dark:text-slate-300 sm:text-xl"
      >
        <span className="sr-only">{words.join(", ")}</span>
        <span aria-hidden="true" className="relative inline-block">
          <FlipWords words={words} className="text-slate-700 dark:text-slate-300" />
        </span>
      </motion.div>
      <motion.p variants={heroItem} className="mt-4 max-w-xs leading-normal">
        {data.title}
      </motion.p>

      <motion.div variants={heroItem} className="my-4 flex items-center gap-4">
        <Button asChild className="h-10 rounded-full px-5">
          <a href={data.contact.resume} target="_blank" rel="noopener noreferrer">
            <FileText aria-hidden="true" />
            Resume
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Button>
        <CustomButton
          as="a"
          href={data.contact.email}
          borderRadius="1.75rem"
          containerClassName="h-10 w-32"
          className="gap-2 bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800"
        >
          <Mail className="size-4" aria-hidden="true" />
          Hire me
        </CustomButton>
        <CopyEmailButton email={data.contact.email.replace(/^mailto:/, "")} />
      </motion.div>

      <motion.div variants={heroItem} className="mt-4 -ml-2">
        {socials}
      </motion.div>
      <motion.footer
        variants={heroItem}
        className="mt-auto hidden flex-col items-start gap-2 pt-8 pb-6 text-gray-500 lg:flex dark:text-neutral-400"
      >
        <VisitCounter />
        <p>{footerText}</p>
      </motion.footer>
    </motion.header>
  );
}
