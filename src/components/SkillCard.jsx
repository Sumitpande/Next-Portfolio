"use client";
import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { config } from "@fortawesome/fontawesome-svg-core";
import { getSkillIcon } from "@/lib/skill-icons";

// Styles are imported once in the root layout; don't inject them at runtime.
config.autoAddCss = false;

export const skillCardVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

// Near-black brand colours (Next.js, GitHub, Kafka...) vanish on a dark background.
function darkModeColor(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.05 ? "#e5e5e5" : hex;
}

export const SkillCard = ({ name, icon, color }) => {
  return (
    <motion.li
      variants={skillCardVariants}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group list-none"
      data-cursor="skill"
      style={{ "--skill": color, "--skill-dark": darkModeColor(color) }}
    >
      <div className="relative flex h-full min-h-[120px] flex-col items-center justify-center space-y-3 p-4">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl bg-[color-mix(in_srgb,var(--skill)_25%,transparent)] opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-[color-mix(in_srgb,var(--skill-dark)_20%,transparent)]"
        />

        <div className="relative flex h-16 w-16 items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl bg-[linear-gradient(135deg,color-mix(in_srgb,var(--skill)_19%,transparent),color-mix(in_srgb,var(--skill)_6%,transparent))] dark:bg-[linear-gradient(135deg,color-mix(in_srgb,var(--skill-dark)_16%,transparent),color-mix(in_srgb,var(--skill-dark)_5%,transparent))]"
          />
          <FontAwesomeIcon
            className="relative z-10 h-9 w-9 text-[var(--skill)] drop-shadow-lg dark:text-[var(--skill-dark)]"
            icon={getSkillIcon(icon)}
            size="2x"
            aria-hidden="true"
          />
        </div>

        <p className="relative z-10 text-center text-sm font-bold text-foreground">
          {name}
        </p>
      </div>
    </motion.li>
  );
};
