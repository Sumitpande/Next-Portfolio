import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { config } from "@fortawesome/fontawesome-svg-core";
import { getSkillIcon } from "@/lib/skill-icons";
import data from "@/data/index.json";

// Styles are imported once in the root layout; don't inject them at runtime.
config.autoAddCss = false;

// Number of marquee rows; alternate rows scroll in opposite directions.
const ROWS = 3;

// Seconds of scrolling per skill; keeps the speed constant however many skills there are.
const SECONDS_PER_SKILL = 3.2;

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

function SkillPill({ skill }) {
  return (
    <li
      data-cursor="skill"
      className="group flex shrink-0 items-center gap-2.5 rounded-full border bg-card/40 py-1.5 pr-4 pl-1.5 transition-[translate,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_0_20px_-6px_var(--skill)] dark:hover:shadow-[0_0_20px_-6px_var(--skill-dark)]"
      style={{ "--skill": skill.color, "--skill-dark": darkModeColor(skill.color) }}
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,color-mix(in_srgb,var(--skill)_22%,transparent),color-mix(in_srgb,var(--skill)_7%,transparent))] text-[var(--skill)] dark:bg-[linear-gradient(135deg,color-mix(in_srgb,var(--skill-dark)_18%,transparent),color-mix(in_srgb,var(--skill-dark)_6%,transparent))] dark:text-[var(--skill-dark)]">
        <FontAwesomeIcon icon={getSkillIcon(skill.icon)} className="size-4" aria-hidden="true" />
      </span>
      <span className="text-sm font-semibold whitespace-nowrap text-foreground">{skill.name}</span>
    </li>
  );
}

function MarqueeRow({ skills, reverse = false, label }) {
  const group = (hidden) => (
    <ul
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : label}
      className="flex shrink-0 items-center gap-3 pr-3"
    >
      {skills.map((skill) => (
        <SkillPill key={skill.name} skill={skill} />
      ))}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden py-1.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
      <div
        className="marquee-track flex w-max"
        data-reverse={reverse || undefined}
        style={{ "--marquee-duration": `${skills.length * SECONDS_PER_SKILL}s` }}
      >
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

/** Skills as opposite-direction logo marquees; pauses on hover. */
export const SkillsSection = () => {
  const skills = data.skills.data.flatMap((group) => group.items);
  const perRow = Math.ceil(skills.length / ROWS);

  return (
    <div className="flex flex-col">
      {Array.from({ length: ROWS }, (_, row) => (
        <MarqueeRow
          key={row}
          skills={skills.slice(row * perRow, (row + 1) * perRow)}
          reverse={row % 2 === 1}
          label={`Skills, row ${row + 1}`}
        />
      ))}
    </div>
  );
};
