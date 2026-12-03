"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";

const SESSION_KEY = "portfolio:visit-counted";
const formatter = new Intl.NumberFormat("en-US");

// Shared across instances (desktop + mobile footers) so a page load counts once.
let visitsPromise;

function loadVisits() {
  if (visitsPromise) return visitsPromise;

  const alreadyCounted = sessionStorage.getItem(SESSION_KEY) === "1";
  visitsPromise = fetch("/api/visits", { method: alreadyCounted ? "GET" : "POST" })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
    .then(({ views }) => {
      if (!Number.isFinite(views)) throw new Error("bad payload");
      sessionStorage.setItem(SESSION_KEY, "1");
      return views;
    })
    .catch((error) => {
      // `next dev` has no Netlify Functions; show a placeholder so the UI is visible.
      if (process.env.NODE_ENV === "development") return 1234;
      console.warn("Visit counter unavailable:", error.message);
      return null;
    });
  return visitsPromise;
}

export function VisitCounter({ className }) {
  // undefined = loading (space reserved), null = unavailable (removed), number = ready
  const [views, setViews] = useState(undefined);
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    loadVisits().then((value) => !cancelled && setViews(value));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (typeof views !== "number" || !inView) return;
    if (reduceMotion) {
      setDisplay(views);
      return;
    }
    const controls = animate(0, views, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [views, inView, reduceMotion]);

  if (views === null) return null;

  return (
    <p
      ref={ref}
      aria-label={views === undefined ? undefined : `${formatter.format(views)} total visits`}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm tabular-nums transition-opacity duration-500",
        views === undefined ? "invisible opacity-0" : "opacity-100",
        className
      )}
    >
      <Eye className="size-4" aria-hidden="true" />
      <span aria-hidden="true">
        {formatter.format(display)} {views === 1 ? "visit" : "visits"}
      </span>
    </p>
  );
}
