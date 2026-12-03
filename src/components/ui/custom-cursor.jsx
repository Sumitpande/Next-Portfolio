"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

// Ring appearance per hover context. Sizes are in px.
const ringStates = {
  default: { width: 32, height: 32, borderRadius: 999, opacity: 1 },
  link: { width: 48, height: 48, borderRadius: 999, opacity: 1 },
  label: { width: 56, height: 56, borderRadius: 999, opacity: 1 },
  skill: { width: 64, height: 64, borderRadius: 999, opacity: 1 },
  text: { width: 3, height: 24, borderRadius: 2, opacity: 1 },
  hidden: { width: 32, height: 32, borderRadius: 999, opacity: 0 },
};

const INTERACTIVE = "a[href], button, [role='button'], summary, label";
const TEXT = "p, li, h1, h2, h3, h4, blockquote";

/** Works out what the cursor is over, from the innermost element outwards. */
function resolveContext(target) {
  if (!(target instanceof Element)) return { state: "default" };

  const explicit = target.closest("[data-cursor]");
  if (explicit) {
    const kind = explicit.getAttribute("data-cursor");
    if (kind === "skill") {
      const dark = document.documentElement.classList.contains("dark");
      const styles = getComputedStyle(explicit);
      const color = styles.getPropertyValue(dark ? "--skill-dark" : "--skill").trim();
      return { state: "skill", color };
    }
    return { state: "label", label: explicit.getAttribute("data-cursor-label") ?? kind };
  }

  const interactive = target.closest(INTERACTIVE);
  if (interactive) {
    const external =
      interactive.tagName === "A" && interactive.getAttribute("target") === "_blank";
    return external ? { state: "label", label: "↗" } : { state: "link" };
  }

  if (target.closest(TEXT)) return { state: "text" };
  return { state: "default" };
}

function useCursorEnabled() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);
  return enabled;
}

export function CustomCursor() {
  const enabled = useCursorEnabled();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });
  const [context, setContext] = useState({ state: "hidden" });
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let visible = false;
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) {
        visible = true;
        ringX.jump(e.clientX);
        ringY.jump(e.clientY);
        setContext(resolveContext(e.target));
      }
    };
    const onOver = (e) => visible && setContext(resolveContext(e.target));
    const onLeave = () => {
      visible = false;
      setContext({ state: "hidden" });
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, x, y, ringX, ringY]);

  if (!enabled) return null;

  const { state, label, color } = context;
  const hideDot = state === "hidden" || state === "link" || state === "label" || state === "text";
  const skillColor = state === "skill" && color ? color : null;
  // Thin halo in the page background colour keeps the cursor visible over dark/light UI.
  const halo = "0 0 0 1px color-mix(in srgb, var(--background) 70%, transparent)";

  return (
    <div
      aria-hidden="true"
      data-cursor-state={state}
      className="pointer-events-none fixed inset-0 z-[9999]"
    >
      {/* Trailing ring */}
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center border-2 text-[11px] font-semibold tracking-tight"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: skillColor ?? "var(--foreground)",
          backgroundColor:
            state === "text"
              ? "var(--foreground)"
              : skillColor
              ? `${skillColor}22`
              : state === "link" || state === "label"
              ? "color-mix(in srgb, var(--foreground) 8%, transparent)"
              : "transparent",
          color: "var(--foreground)",
          boxShadow: halo,
        }}
        animate={{ ...ringStates[state], scale: pressed ? 0.85 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <AnimatePresence>
          {state === "label" && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="whitespace-nowrap"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precise dot */}
      <motion.div
        className="absolute left-0 top-0 size-1.5 rounded-full bg-foreground"
        style={{ x, y, translateX: "-50%", translateY: "-50%", boxShadow: halo }}
        animate={{ opacity: hideDot ? 0 : 1, scale: pressed ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
