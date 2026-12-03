"use client";
import { motion } from "motion/react";

export const revealEase = [0.22, 1, 0.36, 1];

/** Fades content up the first time it scrolls into view. */
export function Reveal({ as = "div", delay = 0, y = 24, className, children, ...props }) {
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, ease: revealEase, delay }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}
