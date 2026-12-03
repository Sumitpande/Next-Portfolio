import { Geist, Geist_Mono } from "next/font/google";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";

import { ThemeProvider } from "@/components/ThemeProvider";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { TerminalLauncher } from "@/components/terminal/terminal-launcher";
import data from "@/data/index.json";
import { siteDescription, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${data.name} — Full Stack Engineer`;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${data.name}` },
  description: siteDescription,
  applicationName: `${data.name} Portfolio`,
  authors: [{ name: data.name, url: siteUrl }],
  creator: data.name,
  keywords: [
    data.name,
    "Full Stack Engineer",
    "Software Engineer",
    "Node.js",
    "TypeScript",
    "React",
    "Next.js",
    "Distributed Systems",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: data.name,
    title,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteDescription,
    creator: "@sumitpande_",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: data.name,
  url: siteUrl,
  jobTitle: "Full Stack Engineer",
  description: siteDescription,
  worksFor: { "@type": "Organization", name: data.experience.data[0]?.company },
  sameAs: data.socials.map((s) => s.url),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <TerminalLauncher />
          <CustomCursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
