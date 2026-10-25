# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js (App Router, TypeScript, Server Components by default) with Tailwind CSS v4 and shadcn/ui conventions, so components from 21st.dev (requested by the user) drop in and inherit the EioS tokens. Chosen because it is the agency's house stack and the access-code validation needs a server endpoint (stubbed as Route Handlers). Local only; no deploy until the agency signs off.

## Users

Readers of the book „Angst? Und weg!“ by Michael Barten-Renon who scan the QR code printed in the book. They arrive on a phone more often than not, already own the book, and want to reach the companion video in their own language. Many are dealing with anxiety, phobias or emotional distress, so the page must feel calm, serious and trustworthy, never salesy.

## Product Purpose

The EioS Video Companion page first explains what EioS is and who Michael Barten-Renon is, then gives book owners access to the companion video: they enter the access code printed in the book, choose one of 13 languages and watch. Afterwards it points them to the official EioS website. Success: a reader understands what they are about to watch, unlocks the video without friction, and knows where to learn more. No additional sales page, no second checkout, no upsell inside the video area.

## Positioning

EioS (Emotion Isolating Operative Suggestion Therapy) is a structured method with a fixed sequence of steps, developed by Michael Barten-Renon, who personally guides viewers through it in the companion video. The page's job is explanation and access, not persuasion to buy.

## Operating Context

- Entry via QR code in the printed book, mostly on mobile.
- Access code printed in the book, format `XXXX-XXXX-XXXX`. Real validation is out of scope for this draft (stubbed, replaced by developers).
- 13 video languages: German, English, Spanish, French, Chinese, Arabic, Indonesian, Urdu, Portuguese, Bengali, Russian, Hindi, Japanese. Video files are not delivered yet; Chinese/Portuguese variants get named once files arrive.
- UI language is English only (confirmed by the agency on 2026-10-24: no German or other localized page versions, no hreflang); only the video file changes with the chosen language. German search demand is met through the German proper nouns (book title, method name) in title, H1, body and structured data.

## Capabilities and Constraints

- English copy from the briefing (V4, 13 Oct 2026) was the baseline; since 24 Oct 2026 all copy is rewritten for conversion/SEO in lib/content.ts (rationale: docs/COPY-STRATEGIE.md), keeping the briefing's approved phrases where possible.
- All copy, facts, links and assets were approved by EioS 1:1 on 2026-10-24; health-related changes need renewed approval.
- No claim of video availability until files exist; use placeholders.
- Official EioS website found by research (24 Oct 2026): https://eiostherapie.de/ (imprint, privacy, contact, method pages verified); set in lib/site.ts, approved by EioS on 2026-10-24.
- Domain, technical code validation and final video files are handled separately.

## Brand Commitments

- EioS brand, not New Edge: white #FFFFFF, black #0A0A0A for type and primary buttons. Design revision v2 (requested by the agency for EioS on 2026-10-24: "more elegant, less depressing, more harmonious proportions") makes app teal #0ECFBF the interface accent, with derived tones for text, focus and deep surfaces. Red #FE0101 stays in the logo's i-dot and in error states only. No violet New Edge gradients.
- Typography per brand book: Archivo (headlines, set at SemiBold 600 since v2 for a calmer page), Inter SemiBold (subheads), Inter Regular (body), IBM Plex Mono (codes and years).
- Primary mark: wordmark „EioS“ in a black frame with a red i-dot, on light backgrounds. White knockout variant for dark surfaces.
- System rules (v2): primary buttons black with white text and soft 12px corners, one primary action per screen (its arrow in app teal); form fields white with a thin cool-grey border and a teal focus ring; soft rounded surfaces instead of black frames; icons reduced and line-based; interface tone direct, no exclamation marks, no hype.
- Voice: sober, evidence-close, no healing promises, no buzzwords („Transformation“, „Revolution“), peer language, not sales language.
- Imagery: documentary, not staged. No stock wellness clichés, no smiling-stock people, no AI-generated imagery or testimonials.

## Evidence on Hand

- Brand book (EioS_Brand_Book.pptx): logo app-tile raster (447 px), portrait of Michael Barten-Renon (344×397, selection reference only), German and English book covers (178 px wide, low resolution, user chose to use the original raster until print files arrive), app photo (off-scope).
- Biographical milestones approved by the user for the founder section (from the brand book): 2009 method developed, since 2013 training physicians, psychologists and educators, 2017 book published. Approved by EioS on 2026-10-24. A fourth row ("2026 · 150+ trained practitioners · book published in 15 languages", brand-book facts) was added in the conversion copy rewrite on 2026-10-24 and was approved by EioS on 2026-10-24.
- Official vector logo master: not supplied. Interim: a measured vector reconstruction of the brand-book raster (public/brand/eios-logo.svg, deviation ≈0.2 % of logo width), disclosed in the handover. Approved by the user on 2026-10-24 for use until EioS supplies the official master.
- The brand-book portrait, the cover raster and the vector logo reconstruction are approved as final by EioS (2026-10-24).
- Book editions found by research: German BoD 2024 (ISBN 9783758329777, e-book 9783759716231); English "Anxiety? Away with it!" (ISBN 9783759761040). No 2017 edition found (brand book says 2017), flagged for EioS.
- Absent and never to be fabricated: testimonials, outcome statistics (incl. the official /eios-studie/ numbers), practice photos, step names of the method. Video files are pending delivery; the player says "being prepared" until then.
- Live since 2026-10-24 at https://eios-video-companion.netlify.app; access codes via env ACCESS_CODES (set by the operator in Netlify).

## Product Principles

1. Explain before access: the reader understands EioS and Michael before reaching the video.
2. The video is the destination: every section leads calmly toward the access block.
3. Say only what can be shown: no efficacy claims, no invented proof.
4. Calm over clever: generous whitespace, one accent (app teal), light surfaces, nothing that pressures a distressed reader.
5. The official website is the onward path, linked from several places.

## Accessibility & Inclusion

WCAG 2.2 AA. Audience under emotional strain and often on mobile: large touch targets, clear labels and errors, no motion that cannot be turned off (respect prefers-reduced-motion), red never used as small text color (#FE0101 on white is about 4:1). Language names shown with their native endonyms so non-English readers can find their video.
