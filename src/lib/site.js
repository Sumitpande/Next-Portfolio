import data from "@/data/index.json";

export const siteUrl = "https://sumitpande.netlify.app";

export const siteDescription = data.title;

// Evaluated at build time (static export), so it updates on each deploy.
export const footerText = `© ${new Date().getFullYear()} ${data.name}. All rights reserved.`;
