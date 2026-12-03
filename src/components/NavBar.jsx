"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
  MobileNavItem,
} from "@/components/ui/resizable-navbar";
import { MoonStar, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";

const navItems = [
  {
    name: "About",
    link: "#about",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Projects",
    link: "#projects",
  },
  {
    name: "Skills",
    link: "#skills",
  },
];

// Theme is unknown on the server, so render a same-size placeholder until mounted.
function ThemeIcon({ mounted, resolvedTheme }) {
  if (!mounted) return <span className="block h-5 w-5" aria-hidden="true" />;
  return resolvedTheme === "dark" ? (
    <Sun className="h-5 w-5" />
  ) : (
    <MoonStar className="h-5 w-5" />
  );
}

export function NavbarDemo() {
  const [activeId, setActiveId] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  const toggleTheme = (event) => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setIsMobileMenuOpen(false);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      setTheme(next);
      return;
    }

    // Circular reveal expanding from the clicked button.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      // Apply the class synchronously so the "new" snapshot has the new theme.
      const root = document.documentElement;
      root.classList.remove("light", "dark");
      root.classList.add(next);
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      // Skipped transitions (e.g. hidden tab) reject; the theme is already applied.
      .catch(() => {});
  };
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // avoid hydration mismatch
  }, []);
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.link.slice(1)))
      .filter(Boolean);
    if (!sections.length) return;

    const inBand = new Set();
    const last = sections[sections.length - 1];
    const isAtBottom = () =>
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;

    const update = () => {
      // The last section may be too short to ever reach the band.
      if (isAtBottom()) return setActiveId(`#${last.id}`);
      const current = sections.find((el) => inBand.has(el.id));
      if (current) {
        setActiveId(`#${current.id}`);
      } else if (sections[0].getBoundingClientRect().top > 0) {
        // Scrolled above the first section (e.g. hero on mobile).
        setActiveId("");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id);
          else inBand.delete(entry.target.id);
        }
        update();
      },
      // A thin band ~40% down the viewport: works regardless of section height.
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <Navbar>
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo />
        <NavItems items={navItems} activeId={activeId} />
        <div className="flex items-center gap-4">
          <Button
            className="z-40 rounded-full border-none"
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mounted ? resolvedTheme : "placeholder"}
                initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                <ThemeIcon mounted={mounted} resolvedTheme={resolvedTheme} />
              </motion.div>
            </AnimatePresence>
          </Button>
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          {navItems.map((item, idx) => {
            const isActive = activeId === item.link;
            return (
              <MobileNavItem key={`mobile-link-${idx}`}>
                <a
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    isActive
                      ? "bg-gray-100 text-neutral-900 dark:bg-neutral-800 dark:text-white"
                      : "text-neutral-600 hover:bg-gray-50 dark:text-neutral-300 dark:hover:bg-neutral-900"
                  )}
                >
                  {item.name}
                </a>
              </MobileNavItem>
            );
          })}
          <MobileNavItem className="mt-1 border-t pt-2">
            <Button
              className="w-full justify-start"
              variant="ghost"
              onClick={toggleTheme}
            >
              <span className="flex items-center gap-2">
                <ThemeIcon mounted={mounted} resolvedTheme={resolvedTheme} />
                <span>
                  {!mounted
                    ? "Theme"
                    : resolvedTheme === "dark"
                    ? "Light Mode"
                    : "Dark Mode"}
                </span>
              </span>
            </Button>
          </MobileNavItem>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
