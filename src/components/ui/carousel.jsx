"use client";
import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

/** Scroll-snap carousel with arrow, dot and keyboard navigation. Renders plain content when there is one slide. */
export function Carousel({ children, label, className }) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  const updateActive = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) {
      setActive(count - 1);
      return;
    }
    let nearest = 0;
    let best = Infinity;
    Array.from(track.children).forEach((slide, i) => {
      const distance = Math.abs(slide.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    setActive(nearest);
  }, [count]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActive);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateActive]);

  const goTo = (index) => {
    const track = trackRef.current;
    const slide = track?.children[index];
    if (!slide) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(Math.min(active + 1, count - 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(Math.max(active - 1, 0));
    }
  };

  if (count <= 1) {
    return <div className={className}>{slides}</div>;
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("flex flex-col gap-3", className)}
    >
      <div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="-mx-1 -my-2 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-1 px-1 py-2 outline-none [scrollbar-width:none] focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-scrollbar]:hidden rounded-2xl"
      >
        {slides.map((slide, i) => (
          <div
            key={slide.key ?? i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className="flex w-[92%] flex-none snap-start"
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5" role="group" aria-label="Choose slide">
          {slides.map((slide, i) => (
            <button
              key={slide.key ?? i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              className={cn(
                "h-1.5 rounded-full outline-none transition-all duration-300 focus-visible:ring-[3px] focus-visible:ring-ring/50",
                i === active
                  ? "w-6 bg-foreground"
                  : "w-1.5 bg-neutral-400/60 hover:bg-neutral-400 dark:bg-neutral-600 dark:hover:bg-neutral-500"
              )}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span
            aria-live="polite"
            className="mr-1 font-mono text-xs tabular-nums text-neutral-500"
          >
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-8 rounded-full"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous project"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-8 rounded-full"
            onClick={() => goTo(active + 1)}
            disabled={active === count - 1}
            aria-label="Next project"
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
