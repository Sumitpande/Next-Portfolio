"use client";
import { useEffect, useState } from "react";

/**
 * True when the device has a precise hovering pointer (mouse/trackpad) and the
 * user hasn't asked for reduced motion. Updates live if either setting changes.
 */
export function useFinePointer() {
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
