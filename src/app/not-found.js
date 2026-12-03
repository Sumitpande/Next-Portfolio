import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DotBackground } from "@/components/DotBackground";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <DotBackground>
      <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          404
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-800 sm:text-5xl dark:text-slate-200">
          Page not found
        </h1>
        <p className="max-w-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back home
        </Link>
      </main>
    </DotBackground>
  );
}
