"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { MotionConfig } from "motion/react";

export function ThemeProvider({ children, ...props }) {
  return (
    <NextThemesProvider {...props}>
      {/* Honour the OS "reduce motion" setting for all motion components. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </NextThemesProvider>
  );
}
