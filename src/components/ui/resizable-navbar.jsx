"use client";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";

import React, { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/ui/magnetic";

export const Navbar = ({ children, className }) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 100);
  });

  return (
    <motion.nav
      aria-label="Main"
      className={cn("sticky inset-x-0 top-5 z-40 w-full", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { visible })
          : child
      )}
    </motion.nav>
  );
};

const COMPACT_NAV_WIDTH = 680;

export const NavBody = ({ children, className, visible }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [fullWidth, setFullWidth] = useState(null);

  // Measure the available width so the shrink animates px -> px smoothly.
  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const observer = new ResizeObserver(([entry]) => {
      setFullWidth(Math.min(entry.contentRect.width, 1280));
    });
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  const width =
    fullWidth == null
      ? "100%"
      : visible
      ? Math.min(fullWidth, COMPACT_NAV_WIDTH)
      : fullWidth;

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{
        backdropFilter: visible ? "blur(10px)" : "blur(0px)",
        boxShadow: visible
          ? "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
          : "0 0 0px rgba(0, 0, 0, 0), 0 0px 0px rgba(0, 0, 0, 0), 0 0 0 0px rgba(0, 0, 0, 0), 0 0 0px rgba(0, 0, 0, 0), 0 0px 0px rgba(0, 0, 0, 0), 0 0px 0 rgba(0, 0, 0, 0) inset",
        width,
        y: visible ? 12 : 0,
      }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 260, damping: 32 }
      }
      className={cn(
        "relative z-[60] mx-auto hidden flex-row items-center justify-between gap-2 self-start rounded-full bg-transparent px-4 py-2 transition-colors duration-300 lg:flex",
        visible && "bg-white/80 dark:bg-neutral-950/80",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick, activeId }) => {
  const [hovered, setHovered] = useState(null);
  const activeIndex = items.findIndex((item) => item.link === activeId);
  // Single pill: follows hover, falls back to the active section.
  const pillIndex = hovered ?? (activeIndex >= 0 ? activeIndex : null);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "hidden flex-1 flex-row items-center justify-center gap-1 text-sm font-medium lg:flex",
        className
      )}
    >
      {items.map((item, idx) => (
        <a
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className={cn(
            "relative px-4 py-2 transition-colors duration-200",
            activeIndex === idx
              ? "text-neutral-900 dark:text-white"
              : "text-neutral-600 dark:text-neutral-300"
          )}
          aria-current={activeIndex === idx ? "location" : undefined}
          key={`link-${idx}`}
          href={item.link}
        >
          {pillIndex === idx && (
            <motion.div
              layoutId="nav-pill"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800"
            />
          )}

          <Magnetic strength={0.25} max={6} className="relative z-20">
            <span>{item.name}</span>
          </Magnetic>
        </a>
      ))}
    </motion.div>
  );
};

export const MobileNav = ({ children, className, visible }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(10px)" : "none",
        boxShadow: visible
          ? "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
          : "none",
        width: visible ? "90%" : "100%",
        paddingRight: visible ? "12px" : "0px",
        paddingLeft: visible ? "12px" : "0px",
        y: visible ? 20 : 0,
      }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 200, damping: 50 }
      }
      data-mobile-nav=""
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between rounded-full bg-transparent px-0 py-2 lg:hidden",
        visible && "bg-white/80 dark:bg-neutral-950/80",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({ children, className }) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between",
        className
      )}
    >
      {children}
    </div>
  );
};

const menuVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -8, transition: { duration: 0.15 } },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 30,
      staggerChildren: 0.04,
      delayChildren: 0.05,
    },
  },
};

const menuItemVariants = {
  hidden: { opacity: 0, x: 8 },
  visible: { opacity: 1, x: 0 },
};

export const MobileNavMenu = ({ children, className, isOpen, onClose }) => {
  const menuRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    const menu = menuRef.current;
    const container = menu?.closest("[data-mobile-nav]");
    const close = () => onCloseRef.current?.();
    const focusables = () =>
      [...(menu?.querySelectorAll("a[href], button:not([disabled])") ?? [])];

    focusables()[0]?.focus({ preventScroll: true });

    const onPointerDown = (e) => {
      if (container && !container.contains(e.target)) close();
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        close();
        container?.querySelector("[aria-controls='mobile-menu']")?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      // Keep keyboard focus inside the open menu.
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          id="mobile-menu"
          variants={menuVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          style={{ transformOrigin: "top right" }}
          className={cn(
            "absolute right-2 top-16 z-50 flex w-56 flex-col items-stretch gap-1 rounded-2xl border bg-white p-2 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] dark:bg-neutral-950",
            className
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavItem = ({ children, className, ...props }) => (
  <motion.div variants={menuItemVariants} className={className} {...props}>
    {children}
  </motion.div>
);

export const MobileNavToggle = ({ isOpen, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
      className="relative flex size-10 items-center justify-center rounded-full text-black outline-none transition-colors hover:bg-gray-100 focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:text-white dark:hover:bg-neutral-800"
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={isOpen ? "close" : "open"}
          initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
          className="flex"
        >
          {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

export const NavbarLogo = () => {
  const scrollToTop = (e) => {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", window.location.pathname);
  };

  return (
    <a
      href="#"
      onClick={scrollToTop}
      aria-label="Sumit Pande, back to top"
      className="group relative z-20 mr-4 flex items-center gap-2 px-2 py-1 text-sm font-normal text-black"
    >
      <Image
        src="/assets/images/avatar.webp"
        alt=""
        width={28}
        height={28}
        priority
        className="size-7 object-contain transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
      />

      <span className="font-medium text-black dark:text-white">
        Sumit Pande
      </span>
    </a>
  );
};
