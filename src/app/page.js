import { DotBackground } from "@/components/DotBackground";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import { NavbarDemo } from "@/components/NavBar";
import Projects from "@/components/Projects";
import { SkillsSection } from "@/components/Skills";
import Socials from "@/components/socials";
import { Reveal } from "@/components/ui/reveal";
import data from "@/data/index.json";
import { cn } from "@/lib/utils";
import { aboutParagraphs, footerText } from "@/lib/site";
import { VisitCounter } from "@/components/VisitCounter";

function Section({ id, title, className, children }) {
  return (
    <Reveal
      as="section"
      id={id}
      aria-labelledby={`${id}-heading`}
      // Offset anchor jumps so the sticky navbar doesn't cover the heading.
      className={cn("scroll-mt-24", className)}
    >
      <h2
        id={`${id}-heading`}
        className="mt-4 mb-2 text-xl font-bold text-neutral-700 dark:text-neutral-100"
      >
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

export default function Home() {
  return (
    <DotBackground>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background focus:shadow-lg"
      >
        Skip to content
      </a>
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">
        <NavbarDemo />
        <main
          id="content"
          tabIndex={-1}
          className="mt-10 grid grid-cols-1 gap-8 px-2 outline-none lg:mt-6 lg:grid-cols-2 lg:gap-12"
        >
          <Hero socials={<Socials />} />
          <div className="flex min-w-0 flex-col gap-3">
            <Section
              id="about"
              title={data.summary.title}
              className="text-black dark:text-neutral-400"
            >
              <div className="space-y-3">
                {aboutParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Section>
            <Section id="experience" title={data.experience.title}>
              <Experience />
            </Section>
            <Section id="projects" title={data.projects.title}>
              <Projects />
            </Section>
            <Section id="skills" title={data.skills.title}>
              <SkillsSection />
            </Section>
          </div>
        </main>
        <footer className="mt-10 mb-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-gray-500 lg:hidden dark:text-neutral-400">
          <VisitCounter className="after:ml-0.5 after:content-['·']" />
          <p>{footerText}</p>
        </footer>
      </div>
    </DotBackground>
  );
}
