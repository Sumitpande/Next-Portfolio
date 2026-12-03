"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useFinePointer } from "@/lib/use-fine-pointer";
import { cn } from "@/lib/utils";

const spring = { stiffness: 300, damping: 18, mass: 0.4 };

/**
 * Pulls its content toward the pointer while hovered and springs back on leave.
 * `strength` scales the pull (0–1); `max` caps it in px.
 */
export function Magnetic({ children, strength = 0.3, max = 10, className }) {
  const ref = useRef(null);
  const enabled = useFinePointer();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  const onPointerMove = (e) => {
    if (!enabled || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const clamp = (v) => Math.max(-max, Math.min(max, v));
    x.set(clamp((e.clientX - (rect.left + rect.width / 2)) * strength));
    y.set(clamp((e.clientY - (rect.top + rect.height / 2)) * strength));
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  // Measure the static outer span so the pull isn't skewed by its own offset.
  return (
    <span
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      className={cn("inline-flex", className)}
    >
      <motion.span style={{ x, y }} className="inline-flex">
        {children}
      </motion.span>
    </span>
  );
}
