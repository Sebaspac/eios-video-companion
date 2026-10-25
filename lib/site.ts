// Also imported by client components, but SITE_URL, URL and SITE_PREVIEW are not
// NEXT_PUBLIC_, so siteUrl and site.isPreview are only reliable on the server.

// URL is Netlify's build-time site URL; SITE_URL overrides it with the final domain.
export const siteUrl = (
  process.env.SITE_URL ??
  process.env.URL ??
  "http://localhost:3000"
).replace(/\/$/, "");

export const site = {
  name: "EioS Video Companion",
  bookTitle: "Angst? Und weg!",
  author: "Michael Barten-Renon",
  company: "EioS Therapiezentren GmbH",
  description:
    "Your book includes a companion video with step-by-step explanations by Michael Barten-Renon. Enter the access code from your book, choose your language and watch.",

  /** Default: noindex, robots.txt disallows all. Launch with SITE_PREVIEW=false. */
  isPreview: process.env.SITE_PREVIEW !== "false",

  /** The privacy policy must also cover this page's access cookie. */
  links: {
    official: "https://eiostherapie.de/",
    imprint: "https://eiostherapie.de/impressum/",
    privacy: "https://eiostherapie.de/datenschutzerklaerung/",
    contact: "https://eiostherapie.de/kontakt/",
    method: "https://eiostherapie.de/was-ist-eios/",
  },

  /** Training-only AI crawlers stay blocked at launch, matching eiostherapie.de. */
  aiCrawlers: {
    allowTraining: false,
  },
} as const;

// TODO: Rename zh and pt to their exact variants (e.g. Simplified/Traditional,
// BR/PT) once the video files are delivered.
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
