"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";

export const TERMINAL_EVENT = "portfolio:terminal";

const Terminal = dynamic(() => import("./terminal").then((m) => m.Terminal), {
  ssr: false,
});

function isTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
}

export function openTerminal() {
  window.dispatchEvent(new CustomEvent(TERMINAL_EVENT));
}

export function TerminalLauncher() {
  // `loaded` keeps the panel mounted after first use so exit animations work and
  // history survives reopening.
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  const show = useCallback(() => {
    setLoaded(true);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLoaded(true);
        setOpen((v) => !v);
        return;
      }
      if (e.key === "`" && !mod && !e.altKey && !isTypingTarget(e.target)) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(TERMINAL_EVENT, show);
    console.info("%c>_ psst — press ` or Ctrl+K to open the terminal", "color:#22c55e;font-family:monospace");
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(TERMINAL_EVENT, show);
    };
  }, [show]);

  return <div>{loaded && <Terminal open={open} onClose={() => setOpen(false)} />}</div>;
}
