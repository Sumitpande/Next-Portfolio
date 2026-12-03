"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

// Slowly rotating field of points behind the hero.
function RotatingPoints({ onFirstFrame }) {
  const ref = useRef();
  const firstFrame = useRef(false);
  const positions = useMemo(() => {
    const arr = new Float32Array(600 * 3);
    for (let i = 0; i < arr.length; i++) arr[i] = (Math.random() - 0.5) * 6;
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (process.env.NODE_ENV !== "production") window.__sceneFrames = (window.__sceneFrames ?? 0) + 1;
    ref.current.rotation.y += delta * 0.08;
    if (!firstFrame.current) {
      firstFrame.current = true;
      onFirstFrame?.();
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#64748b" transparent opacity={0.8} />
    </points>
  );
}

export default function PointFieldScene({ active, onReady }) {
  useEffect(() => () => {
    if (process.env.NODE_ENV !== "production") delete window.__sceneFrames;
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 5], fov: 50 }}
    >
      <RotatingPoints onFirstFrame={onReady} />
    </Canvas>
  );
}
