/**
 * Central site configuration.
 *
 * Everything the client still has to confirm lives here, so launching
 * the page means editing this one file:
 *  - official EioS URLs (website, imprint, privacy, contact)
 *  - the video file per language (kept server-only in lib/video-sources.ts)
 *  - whether the page is still a non-indexed preview
 */

/**
 * Absolute origin of this page (canonical, Open Graph, sitemap, JSON-LD).
 * SITE_URL wins (final domain); on Netlify the build provides URL (the
 * project's main URL) as a fallback; locally it is localhost.
 */
export const siteUrl = (process.env.SITE_URL ?? process.env.URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: "EioS Video Companion",
  bookTitle: "Angst? Und weg!",
  author: "Michael Barten-Renon",
  /** Legal entity as named in the EioS brand book (closing slide). Confirm against the imprint before launch. */
  company: "EioS Therapiezentren GmbH",
  description:
    "Your book includes a companion video with step-by-step explanations by Michael Barten-Renon. Enter the access code from your book, choose your language and watch.",

  /**
   * Preview mode (default): noindex/nofollow, robots.txt disallows all, the
   * reference portrait is tagged. Launch: build with SITE_PREVIEW=false.
   * Read at build time on the server only.
   */
  isPreview: process.env.SITE_PREVIEW !== "false",

  /**
   * Official EioS pages, found by research on 24 Oct 2026 (eios-therapy.com
   * redirects here; all four return 200). To be confirmed by EioS.
   * Note: the privacy policy must also cover this page's access cookie.
   */
  links: {
    official: "https://eiostherapie.de/",
    imprint: "https://eiostherapie.de/impressum/",
    privacy: "https://eiostherapie.de/datenschutzerklaerung/",
    contact: "https://eiostherapie.de/kontakt/",
    /** Official method description; used as the entity URL in structured data. */
    method: "https://eiostherapie.de/was-ist-eios/",
  },

  /**
   * AI crawler policy for robots.txt at launch. Mirrors the official site
   * (eiostherapie.de, Oct 2026): search and user-triggered AI agents may
   * read and cite the page; crawlers that only collect training data are
   * blocked. Set `allowTraining: true` to open those as well.
   */
  aiCrawlers: {
    allowTraining: false,
  },
} as const;

/**
 * The 13 video languages from the briefing, in the briefing's order.
 * `native` helps readers who do not read English find their video.
 * Chinese and Portuguese variants (e.g. Simplified/Traditional, BR/PT)
 * get renamed once the final video files are delivered.
 */
export const VIDEO_LANGUAGES = [
  { code: "de", label: "German", native: "Deutsch" },
  { code: "en", label: "English", native: "English" },
  { code: "es", label: "Spanish", native: "Español" },
  { code: "fr", label: "French", native: "Français" },
  { code: "zh", label: "Chinese", native: "中文" },
  { code: "ar", label: "Arabic", native: "العربية", dir: "rtl" },
  { code: "id", label: "Indonesian", native: "Bahasa Indonesia" },
  { code: "ur", label: "Urdu", native: "اردو", dir: "rtl" },
  { code: "pt", label: "Portuguese", native: "Português" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "ru", label: "Russian", native: "Русский" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "ja", label: "Japanese", native: "日本語" },
] as const satisfies ReadonlyArray<{
  code: string;
  label: string;
  native: string;
  dir?: "rtl";
}>;

export type VideoLanguage = (typeof VIDEO_LANGUAGES)[number];
export type VideoLanguageCode = VideoLanguage["code"];
