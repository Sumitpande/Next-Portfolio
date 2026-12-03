"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Decides whether a 3D scene should load at all: desktop width, precise pointer,
 * no reduced-motion preference and WebGL support. Re-evaluates on changes.
 */
function useCan3D() {
  const [can, setCan] = useState(false);
  useEffect(() => {
    if (!supportsWebGL()) return;
    const queries = [
      window.matchMedia("(min-width: 1024px)"),
      window.matchMedia("(hover: hover) and (pointer: fine)"),
      window.matchMedia("(prefers-reduced-motion: no-preference)"),
    ];
    const update = () => setCan(queries.every((q) => q.matches));
    update();
    queries.forEach((q) => q.addEventListener("change", update));
    return () => queries.forEach((q) => q.removeEventListener("change", update));
  }, []);
  return can;
}

/** Resolves once the browser is idle after load, so 3D never competes with first paint. */
function useIdle() {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const ric = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 300));
    const cic = window.cancelIdleCallback ?? clearTimeout;
    let id;
    const schedule = () => (id = ric(() => setIdle(true), { timeout: 2000 }));
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (id) cic(id);
    };
  }, []);
  return idle;
}

/**
 * Mount point for a lazily loaded 3D scene.
 * `children` is a render function receiving `{ active, onReady }`:
 *   - active:  whether the container is on screen (scene should pause when false)
 *   - onReady: call once the first frame has rendered to fade the scene in
 */
export function SceneMount({ children, className }) {
  const ref = useRef(null);
  const can3D = useCan3D();
  const idle = useIdle();
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "100px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldRender = can3D && idle;

  // Once loaded, keep the scene mounted: when conditions change (e.g. reduced motion
  // switched on) it is paused and hidden instead of torn down and rebuilt.
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (shouldRender) setLoaded(true);
  }, [shouldRender]);

  const visible = ready && can3D;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-scene-state={!loaded ? "off" : !can3D ? "paused" : ready ? "ready" : "loading"}
      className={cn(
        "pointer-events-none transition-opacity duration-1000",
        visible ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {loaded && children({ active: inView && can3D, onReady: () => setReady(true) })}
    </div>
  );
}
