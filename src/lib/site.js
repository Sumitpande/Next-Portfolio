import data from "@/data/index.json";

export const siteUrl = "https://sumitpande.netlify.app";

export const siteDescription = data.title;

// Evaluated at build time (static export), so it updates on each deploy.
export const footerText = `© ${new Date().getFullYear()} ${data.name}`;

const [startYear, startMonth] = data.summary.careerStart.split("-").map(Number);
const monthsOfExperience =
  (new Date().getFullYear() - startYear) * 12 + new Date().getMonth() + 1 - startMonth;
export const yearsOfExperience = `${Math.floor(monthsOfExperience / 12)}+`;

export const aboutParagraphs = data.summary.paragraphs.map((p) =>
  p.replace("{years}", yearsOfExperience)
);
