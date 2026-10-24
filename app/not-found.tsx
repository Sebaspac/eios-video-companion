import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found | EioS",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main id="main" className="page-container flex min-h-dvh flex-col justify-center gap-8 py-16">
      <Link href="/" aria-label="EioS home" className="w-fit">
        <Logo className="h-10 w-auto text-ink" decorative />
      </Link>
      <div className="flex flex-col gap-4">
        <h1 className="text-h2">Page not found</h1>
        <p className="measure text-lead text-ink-soft">
          This address doesn’t exist. Your companion video is on the start page.
        </p>
      </div>
      <Button asChild size="lg" signal className="w-fit">
        <Link href="/#access">Go to your video</Link>
      </Button>
    </main>
  );
}
