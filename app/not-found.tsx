import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found | EioS",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

/* Same world as the page: white ground, one soft teal panel, the one signal action (teal arrow). */
export default function NotFound() {
  return (
    <main id="main" className="page-container flex min-h-dvh flex-col justify-center gap-10 py-16">
      <Link href="/" aria-label="EioS home" className="w-fit">
        <Logo className="h-10 w-auto text-ink" decorative />
      </Link>
      <div className="max-w-[40rem] rounded-xl bg-teal-soft p-6 sm:p-8 md:p-12">
        <h1 className="text-h2">Page not found</h1>
        <p className="mt-4 text-lead text-ink-soft">
          This address doesn’t exist. Your companion video is on the start page.
        </p>
        <Button asChild size="lg" signal className="mt-8 w-full sm:w-fit">
          <Link href="/#access">
            Go to your video
            <ArrowRight aria-hidden="true" strokeWidth={1.5} />
          </Link>
        </Button>
      </div>
    </main>
  );
}
