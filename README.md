# EioS Video Companion

Landing page for readers of „Angst? Und weg!“ by Michael Barten-Renon. Readers arrive via the QR code in the book. The page explains EioS and Michael. Readers then unlock the companion video with the access code from their book, choose one of 13 languages and are pointed onward to the official EioS website.

Status: **approved by EioS 1:1 and live** at https://eios-video-companion.netlify.app. The operator guide (access codes, videos, privacy) is in [UEBERGABE.md](UEBERGABE.md).

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
npm run typecheck
```

Requires Node.js 20+ (built and tested with Node 22, Next.js 16.4, React 19.3).

## Stack

- **Next.js 16** (App Router). Server Components by default. Client components only where state is needed: header, step schema, access flow.
- **Tailwind CSS v4**, with design tokens in `app/globals.css`.
- **shadcn/ui** conventions (`components.json`, `components/ui/*`, `cn()` in `lib/utils.ts`).
- **21st.dev components**, re-skinned to EioS:
  - Header base: „Header 1“ by efferd → `components/site-header.tsx`, `components/ui/menu-toggle-icon.tsx`, `hooks/use-scroll.ts`
  - Video player: Hirael (MIT, Mohammad Shehadeh) → `components/ui/video-player.tsx`
  - Stepper: Origin UI → `components/ui/stepper.tsx`
  - Primitives: shadcn/ui Button, Input, Label, Select, Slider
- Fonts self-hosted via `next/font`, as specified in the brand book: Archivo, Inter, IBM Plex Mono.
- Icons: lucide-react (line icons, stroke 1.5).

## Configuration and copy

- `lib/content.ts`: **all visible copy** (and the FAQ that feeds the structured data and `/llms.txt`). The reasoning behind it is in [docs/COPY-STRATEGIE.md](docs/COPY-STRATEGIE.md).
- `lib/site.ts`: public configuration.
- `lib/video-sources.ts`: server-only video map.

| Key | What | Today |
|---|---|---|
| `site.links.*` | Official website, imprint, privacy, contact, method page | `https://eiostherapie.de/…`. Found by research and all return 200; EioS still needs to confirm them |
| `VIDEO_SOURCES` (in `lib/video-sources.ts`, server-only) | Video file per language (MP4 H.264/AAC recommended, optional poster + WebVTT captions; HLS would need hls.js) | `null` → the player shows a clearly marked placeholder |
| `VIDEO_LANGUAGES` | 13 languages in briefing order with native names | Rename the Chinese/Portuguese variants once the files exist |
| `content.founder.milestones` | 2009 / 2013 / 2017 / today, from the brand book | Waiting for client sign-off |
| `site.isPreview` | Driven by the env var `SITE_PREVIEW` | Preview by default. Launch: build with `SITE_PREVIEW=false` |
| `site.aiCrawlers.allowTraining` | Whether AI training crawlers may read the page | `false`, mirroring eiostherapie.de |

## Hosting (Netlify)

- Project: `eios-video-companion` (team NEWEDGE). URL: https://eios-video-companion.netlify.app (live mode, indexable). Dashboard: https://app.netlify.com/projects/eios-video-companion
- `netlify.toml` builds with `npm run build` and publishes `.next` on Node 22. The Next.js runtime `@netlify/plugin-nextjs` is listed explicitly. Without it, uploads deploy no functions, and `/api/access` and `/api/video` would not work.
- Access is controlled in Netlify under Project configuration → General → Visitor access (team login or password).
- Launch: set the environment variables `SITE_PREVIEW=false` and `SITE_URL=https://<final-domain>` in Netlify and redeploy. Netlify provides `URL` automatically as a fallback for canonical and Open Graph URLs.

## SEO and AI search

**Launch build**

```bash
SITE_PREVIEW=false SITE_URL=https://<final-domain> npm run build
```

The build fails if `SITE_URL` is missing in launch mode, so canonical and Open Graph URLs can never point to localhost.

| | Preview (default) | Launch (`SITE_PREVIEW=false`) |
|---|---|---|
| robots meta | `noindex, nofollow` | `index, follow`, large image previews |
| `/robots.txt` | `Disallow: /` | Allow `/`, disallow `/api/`. AI training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot …) are blocked; search and answer agents are allowed. Sitemap link included |
| `/sitemap.xml` | empty | the page URL |
| Design contract comment | in HTML | removed |
| Reference-portrait tag | shown | hidden |

- **Metadata:** title, description, canonical, Open Graph and Twitter card (`app/layout.tsx`). Share image: `app/opengraph-image.png`, with headline, cover and logo.
- **Structured data** (`components/seo/json-ld.tsx`): Organization (with `sameAs`), WebSite, WebPage (`dateModified`), Person, Book (ISBNs of the current editions, English translation), DefinedTerm EioS and FAQPage. FAQPage is generated from the visible FAQ. Add a VideoObject once the video files exist.
- **`/llms.txt`:** a plain-text summary for AI assistants, generated from `lib/content.ts`.
- **Freshness:** `content.meta.updated` drives the visible „Last updated“ line and `dateModified`. Update it with every content change.
- **Verification:** an automated check covers about 48 points (head tags, robots, sitemap, JSON-LD consistency, H1/H2, `lang="de"` on the book title, external links). It passes in both modes. After going live, also test with Google's Rich Results Test and Search Console.

## Access code flow

The gate is enforced on the server. Video URLs never reach the browser until a code has been accepted.

- UI: `components/video-access/*` (the player chunk loads only when a real video source exists).
- Shared helpers: `lib/access.ts`. Cookie helpers: `lib/access-cookie.ts`. Server-only video map: `lib/video-sources.ts`.

| Endpoint | Request | Responses |
|---|---|---|
| `POST /api/access` | `{ "code": "XXXX-XXXX-XXXX" }`, body ≤ 1 KB | `200 {ok:true}` + httpOnly cookie `eios_access` · `400 {reason:"format"}` · `401 {reason:"not_recognised"}` · `413 {reason:"too_large"}` |
| `GET /api/access` | none | `200 {unlocked: boolean}` |
| `DELETE /api/access` | none | `200 {unlocked:false}`, clears the cookie („Use a different code“) |
| `GET /api/video?lang=xx` | cookie | `200 {ok:true, source: VideoSource \| null}` · `401 {reason:"locked"}` · `400 {reason:"unknown_language"}` |

- **Validation:** a code is accepted only if it is in the server-only env var `ACCESS_CODES`, which takes comma- or newline-separated codes. If the variable is missing, the API fails closed with `503 {reason:"unavailable"}`.
- **Session:** the `eios_access` cookie is an HMAC-SHA256-signed token with an expiry of 180 days.
  - The key comes from `ACCESS_TOKEN_SECRET` if set. Otherwise it is derived from `ACCESS_CODES`, so changing the codes invalidates old sessions.
  - Signature and expiry are checked on every request.
- **Rate limit:** a best-effort limit per function instance on `POST /api/access` answers `429 {reason:"too_many_attempts"}`.
- **Local test:**

  ```bash
  ACCESS_CODES=ABCD-EFGH-1234 npm run build
  ACCESS_CODES=ABCD-EFGH-1234 npm run start
  ```
- `localStorage` only remembers the chosen language (`eios-companion:v1`), never the unlock.
- Set `SITE_URL` in the hosting environment. It is used for absolute OG and canonical URLs.

## Brand assets

- `public/brand/eios-logo.svg` and `eios-logo-white.svg`, plus the inline component `components/brand/Logo.tsx`. These are a vector reconstruction of the brand book raster (Arial Bold outlines, frame and bar measured to within 0.2 % of the original). **Replace with the official vector master as soon as it is available.**
- `public/brand/cover-angst-und-weg.webp` and `portrait-michael-barten-renon.webp` are upscaled from low-resolution brand book images. Replace with print data or high-resolution files under the same file name.
- `brand-assets-source/` holds the untouched originals, for reference.

## Structure

```
app/            layout (fonts, metadata, direction contract), page, globals.css, icons, api/access
components/
  brand/        Logo, BookMockup, book-title (WithBookTitle/RichText), new-tab helpers
  sections/     hero, about-eios (+ step-schema), founder, book-video, video-access, explore-further
  video-access/ client flow: code form, language select, stepper, player stage
  ui/           shadcn / 21st.dev primitives, adapted to the EioS tokens
lib/            site config, access helpers, cn()
```

## Design rules (short version)

White ground with soft teal-soft panels (`#E6F8F6`). Ink `#0A0A0A` for type and the primary button. App teal `#0ECFBF` is the accent: fills, lines and marks only, never text on white. `teal-strong` `#08776F` is for links, focus, icons and small text. Red `#FE0101` appears only in the logo's i-dot and in error states. Corners are soft: 12px for controls, 24px for surfaces, 32px for the access panel. Shadows are teal-tinted and reserved for lifted objects (`shadow-soft`, `shadow-lift`). Archivo SemiBold for headlines, Inter for body, IBM Plex Mono only for codes and years. The full system is in [DESIGN.md](DESIGN.md).
