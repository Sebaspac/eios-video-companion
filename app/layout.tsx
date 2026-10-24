import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";

import { content } from "@/lib/content";
import { site, siteUrl } from "@/lib/site";

import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: content.meta.title,
  description: content.meta.description,
  applicationName: site.name,
  authors: [{ name: site.author }],
  alternates: { canonical: "/" },
  robots: site.isPreview
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    siteName: site.name,
    locale: "en_GB",
    title: content.meta.title,
    description: content.meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: content.meta.title,
    description: content.meta.description,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

/*
 * Direction contract (impeccable). Internal design notes: emitted as an HTML
 * comment only when SITE_DESIGN_CONTRACT=true (local design reviews), never
 * on a public deploy (see DESIGN.md).
 */
const DIRECTION_CONTRACT = `<!--
THESIS: An explanation-first companion page organised by the EioS logo's own grammar, a thin black frame broken by one red mark; it refuses the wellness-landing default of soft gradients, smiling stock and testimonial carousels.
OWN-WORLD: White ground, #0A0A0A ink, square-cornered black frames, one red bar (#FE0101) as the only colour signal; Archivo Bold over Archivo Light like the book cover, Inter body, IBM Plex Mono only for codes, steps and years.
STORY: The reader learns what EioS is, meets Michael, sees the video comes with the book, unlocks it with the book code, picks one of 13 languages, watches, then visits the official site.
FIRST VIEWPORT: 60/40 grid. Left: two-weight H1, subline, black "Access my video" button with the red bar breaking its top edge, text link "What is EioS?". Right: the real cover standing in a black frame it breaks out of.
FORM: brand-pinned world plus briefing-pinned structure (V4, sections 01-08); concept-seed not run because both are pinned, skip confirmed by the user on 2026-10-24; seed key: n/a (user-confirmed).
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <body>
        {process.env.SITE_DESIGN_CONTRACT === "true" && (
          <div hidden dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }} />
        )}
        <a
          href="#main"
          className="sr-only z-[100] bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
