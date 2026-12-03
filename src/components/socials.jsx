import { Github, Linkedin } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import data from "@/data/index.json";

const lucideIcons = { github: Github, linkedin: Linkedin };

function SocialIcon({ item }) {
  if (item.local) {
    // Mask the SVG so it inherits currentColor like the lucide icons.
    return (
      <span
        aria-hidden="true"
        className="block size-5 bg-current"
        style={{
          maskImage: `url(${item.local})`,
          WebkitMaskImage: `url(${item.local})`,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      />
    );
  }
  const Icon = lucideIcons[item.icon];
  return Icon ? <Icon size={20} aria-hidden="true" /> : null;
}

export default function Socials() {
  return (
    <ul className="flex items-center gap-2" aria-label="Social links">
      {data.socials.map((item) => (
        <li key={item.platform}>
          <Magnetic strength={0.4} max={8}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.platform} (opens in a new tab)`}
              title={item.platform}
              className="flex size-9 items-center justify-center rounded-full text-gray-500 outline-none transition-colors hover:bg-accent hover:text-gray-900 focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <SocialIcon item={item} />
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}
