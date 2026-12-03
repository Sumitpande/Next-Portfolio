"use client";
import { motion } from "motion/react";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FlipWords } from "@/components/ui/flip-words";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { Magnetic } from "@/components/ui/magnetic";
import { HeroBackground } from "@/components/three/hero-background";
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
      className="relative z-10 flex flex-col gap-1 lg:sticky lg:top-24 lg:min-h-[calc(100dvh-7rem)] lg:self-start"
    >
      <HeroBackground className="lg:-inset-x-16 lg:-inset-y-12 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" />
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
        <Magnetic>
          <Button asChild className="h-10 rounded-full px-5">
            <a href={data.contact.resume} target="_blank" rel="noopener noreferrer">
              <FileText aria-hidden="true" />
              Resume
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Button>
        </Magnetic>
        <Magnetic>
          <CopyEmailButton email={data.contact.email.replace(/^mailto:/, "")} />
        </Magnetic>
      </motion.div>

      <motion.div variants={heroItem} className="mt-4 -ml-2">
        {socials}
      </motion.div>
      <motion.footer
        variants={heroItem}
        className="mt-auto hidden flex-wrap items-center gap-x-2 gap-y-1 pt-8 pb-6 text-sm text-gray-500 lg:flex dark:text-neutral-400"
      >
        <VisitCounter className="after:ml-0.5 after:content-['·']" />
        <p>{footerText}</p>
      </motion.footer>
    </motion.header>
  );
}
