import { cn } from "@/lib/utils";

export function DotBackground({ children }) {
  return (
    // overflow-x-clip (not hidden) prevents stray horizontal scroll without breaking sticky.
    <div className="relative min-h-dvh w-full overflow-x-clip bg-background">
      {/* Fixed, viewport-sized layer so the fade stays consistent on long pages. */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed inset-0",
          "[background-size:20px_20px]",
          "[background-image:radial-gradient(#d4d4d4_1px,transparent_1px)]",
          "dark:[background-image:radial-gradient(#404040_1px,transparent_1px)]",
          "[mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_85%)]"
        )}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
