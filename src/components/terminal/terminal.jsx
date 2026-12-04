"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { X } from "lucide-react";
import data from "@/data/index.json";
import { aboutParagraphs } from "@/lib/site";

const email = data.contact.email.replace(/^mailto:/, "");
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const HELP = [
  ["help", "show this list"],
  ["whoami", "who is this guy?"],
  ["about", "a short bio"],
  ["ls projects", "list projects"],
  ["cat experience", "work history"],
  ["skills", "tech stack by category"],
  ["socials", "where to find me"],
  ["resume", "open my resume"],
  ["ssh hire-me", "copy my email to get in touch"],
  ["theme dark|light|system", "switch colour theme"],
  ["clear", "clear the screen"],
  ["exit", "close the terminal (or Esc)"],
];

const COMPLETIONS = [
  "help", "whoami", "about", "ls projects", "cat experience", "skills", "socials",
  "resume", "ssh hire-me", "theme dark", "theme light", "theme system", "clear", "exit",
];

function Link({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sky-400 underline decoration-sky-400/40 underline-offset-2 hover:decoration-sky-400 focus-visible:outline-2 focus-visible:outline-sky-400"
    >
      {children}
    </a>
  );
}

const Muted = ({ children }) => <span className="text-neutral-500">{children}</span>;
const Accent = ({ children }) => <span className="text-emerald-400">{children}</span>;

const WELCOME = [
  <span key="w">
    Welcome to <Accent>sumit@portfolio</Accent>. Type <Accent>help</Accent> to get started.
  </span>,
];

function commonPrefix(list) {
  return list.reduce((acc, s) => {
    let i = 0;
    while (i < acc.length && acc[i] === s[i]) i++;
    return acc.slice(0, i);
  });
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function Terminal({ open, onClose }) {
  const { setTheme } = useTheme();
  const [lines, setLines] = useState(() => WELCOME.map((content, id) => ({ id, content })));
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const returnFocusRef = useRef(null);
  const nextId = useRef(WELCOME.length);

  const print = (...contents) =>
    setLines((prev) => [...prev, ...contents.map((content) => ({ id: nextId.current++, content }))]);

  // Remember what had focus, lock page scroll, and restore both on close.
  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    inputRef.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = prevOverflow;
      returnFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = async (raw) => {
    const cmd = raw.trim().replace(/\s+/g, " ");
    print(
      <span>
        <Accent>sumit@portfolio</Accent>:<span className="text-sky-400">~</span>$ {raw}
      </span>
    );
    if (!cmd) return;

    const [name, ...args] = cmd.toLowerCase().split(" ");
    const arg = args.join(" ");

    switch (name) {
      case "help":
        print(
          ...HELP.map(([c, d]) => (
            <span className="grid grid-cols-[minmax(0,13rem)_1fr] gap-x-4">
              <Accent>{c}</Accent>
              <Muted>{d}</Muted>
            </span>
          ))
        );
        return;
      case "whoami":
        print(`${data.name} — ${data.title}`);
        return;
      case "about":
        print(...aboutParagraphs);
        return;
      case "ls":
        if (arg && arg !== "projects") break;
        print(
          ...data.projects.data.map((p) => (
            <span>
              <span className="text-sky-400">{slug(p.name)}/</span>{" "}
              <Muted>{p.tags?.join(", ")}</Muted>
              {p.link && (
                <>
                  {" "}
                  <Link href={p.link}>source</Link>
                </>
              )}
              {p.live && (
                <>
                  {" "}
                  <Link href={p.live}>live</Link>
                </>
              )}
            </span>
          ))
        );
        return;
      case "cat":
        if (arg !== "experience") {
          print(<span className="text-red-400">cat: {arg || "(missing file)"}: No such file. Try `cat experience`.</span>);
          return;
        }
        print(
          ...data.experience.data.map((job) => (
            <span>
              <Accent>{job.title}</Accent> @ <Link href={job.companyPage}>{job.company}</Link>{" "}
              <Muted>({job.duration})</Muted>
            </span>
          ))
        );
        return;
      case "skills":
        print(
          ...data.skills.data.map((group) => (
            <span>
              <Accent>{group.category}</Accent>
              <Muted>: </Muted>
              {group.items.map((i) => i.name).join(", ")}
            </span>
          ))
        );
        return;
      case "socials":
        print(
          ...data.socials.map((s) => (
            <span className="grid grid-cols-[6rem_1fr] gap-x-4">
              <Muted>{s.platform}</Muted>
              <Link href={s.url}>{s.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</Link>
            </span>
          ))
        );
        return;
      case "resume":
        window.open(data.contact.resume, "_blank", "noopener,noreferrer");
        print(<span>Opening resume… <Link href={data.contact.resume}>click here</Link> if it was blocked.</span>);
        return;
      case "ssh": {
        if (arg !== "hire-me") break;
        print(<Muted>Connecting to hire-me… handshake ok.</Muted>);
        const ok = await copy(email);
        print(
          ok ? (
            <span>
              <Accent>✓</Accent> Copied <span className="text-sky-400">{email}</span> to your clipboard. Talk soon!
            </span>
          ) : (
            <span>
              Couldn&apos;t access the clipboard — reach me at <Link href={data.contact.email}>{email}</Link>
            </span>
          )
        );
        return;
      }
      case "theme":
        if (!["dark", "light", "system"].includes(arg)) {
          print(<span className="text-red-400">usage: theme dark|light|system</span>);
          return;
        }
        setTheme(arg);
        print(<span>Theme set to <Accent>{arg}</Accent>.</span>);
        return;
      case "clear":
        setLines([]);
        return;
      case "exit":
        onClose();
        return;
      case "sudo":
        print(<span className="text-amber-400">Nice try. This incident will be reported. 🙂</span>);
        return;
      default:
        break;
    }
    print(
      <span className="text-red-400">
        command not found: {cmd}. Type <Accent>help</Accent> for a list of commands.
      </span>
    );
  };

  const complete = () => {
    const value = input.trimStart().toLowerCase();
    if (!value) return;
    const matches = COMPLETIONS.filter((c) => c.startsWith(value));
    if (matches.length === 1) {
      setInput(matches[0]);
    } else if (matches.length > 1) {
      const prefix = commonPrefix(matches);
      if (prefix.length > value.length) setInput(prefix);
      else print(<Muted>{matches.join("    ")}</Muted>);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (input.trim()) setHistory((h) => [...h, input]);
      setHistoryIndex(-1);
      run(input);
      setInput("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      complete();
    } else if (e.key === "ArrowUp") {
      if (!history.length) return;
      e.preventDefault();
      const i = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(i);
      setInput(history[i]);
    } else if (e.key === "ArrowDown") {
      if (historyIndex === -1) return;
      e.preventDefault();
      const i = historyIndex + 1;
      if (i >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(i);
        setInput(history[i]);
      }
    } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  // Focus trap: Tab is used for completion in the input; from anywhere else in
  // the dialog, Tab/Shift+Tab cycles between the dialog's own focusable elements.
  const onDialogKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key !== "Tab" || e.target === inputRef.current) return;
    const focusables = [...e.currentTarget.querySelectorAll("a[href], button, input")];
    const i = focusables.indexOf(e.target);
    const next = focusables[(i + (e.shiftKey ? -1 : 1) + focusables.length) % focusables.length];
    e.preventDefault();
    next?.focus();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="terminal"
          className="fixed inset-0 z-[200] flex items-start justify-center px-3 pt-4 sm:pt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio terminal"
            onKeyDown={onDialogKeyDown}
            initial={{ y: -24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -16, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="relative flex max-h-[min(32rem,calc(100dvh-2rem))] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-white/10 bg-neutral-950/95 font-mono text-[13px] leading-relaxed text-neutral-200 shadow-2xl shadow-black/50"
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
              <span className="size-3 rounded-full bg-red-500/80" aria-hidden="true" />
              <span className="size-3 rounded-full bg-amber-400/80" aria-hidden="true" />
              <span className="size-3 rounded-full bg-emerald-500/80" aria-hidden="true" />
              <span className="ml-2 flex-1 truncate text-xs text-neutral-400">sumit@portfolio: ~</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="rounded p-1 text-neutral-400 hover:bg-white/10 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-3"
              onMouseUp={() => {
                // Click anywhere to focus the prompt, but don't steal a text selection.
                if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
              }}
            >
              <div role="log" aria-live="polite" className="flex flex-col gap-0.5 break-words whitespace-pre-wrap">
                {lines.map((line) => (
                  <div key={line.id}>{line.content}</div>
                ))}
              </div>
              <label className="mt-0.5 flex items-center gap-2">
                <span className="shrink-0" aria-hidden="true">
                  <Accent>sumit@portfolio</Accent>:<span className="text-sky-400">~</span>$
                </span>
                <span className="sr-only">Terminal command</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="send"
                  className="min-w-0 flex-1 bg-transparent text-neutral-100 caret-emerald-400 outline-none"
                />
              </label>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
