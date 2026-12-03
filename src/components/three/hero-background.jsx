"use client";
import dynamic from "next/dynamic";
import { SceneMount } from "@/components/three/scene-mount";
import { cn } from "@/lib/utils";

// The Three.js bundle is only fetched when SceneMount decides to render it.
const PointFieldScene = dynamic(() => import("@/components/three/point-field-scene"), {
  ssr: false,
});

export function HeroBackground({ className }) {
  return (
    <SceneMount className={cn("absolute inset-0 -z-10", className)}>
      {({ active, onReady }) => <PointFieldScene active={active} onReady={onReady} />}
    </SceneMount>
  );
}
