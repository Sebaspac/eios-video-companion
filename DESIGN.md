---
name: EioS Video Companion
description: Explanation-first companion page for readers of „Angst? Und weg!“; white ground, ink type, soft teal surfaces and one app-teal accent (v2, elegant and light).
colors:
  ink: "#0a0a0a"
  ink-soft: "#3d3d3d"
  ink-muted: "#5a5a5a"
  paper: "#ffffff"
  teal: "#0ecfbf"
  teal-strong: "#08776f"
  teal-deep: "#0b3b38"
  teal-soft: "#e6f8f6"
  teal-tint: "#c9f0eb"
  line: "#dde7e6"
  line-strong: "#c3d1cf"
  line-field: "#7a8e8b"
  signal: "#fe0101"
typography:
  display:
    fontFamily: "Archivo, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(2rem, min(1.1rem + 3.2vw, 4.6vw), 3.25rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  display-light:
    fontFamily: "Archivo, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(2rem, min(1.1rem + 3.2vw, 4.6vw), 3.25rem)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Archivo, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.625rem, 1.3rem + 1.3vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.016em"
  title:
    fontFamily: "Archivo, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.1875rem, 1.1rem + 0.35vw, 1.375rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.06rem + 0.3vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
    fontFeature: "\"cv11\", \"ss01\""
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.375
  caption:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  data:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.02em"
    fontFeature: "\"tnum\""
  data-lg:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "\"tnum\""
  code:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "1.125rem"
    fontWeight: 400
    letterSpacing: "0.14em"
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
  full: "9999px"
spacing:
  stack-sm: "16px"
  stack-md: "24px"
  stack-lg: "40px"
  track-gap: "32px"
  target-min: "44px"
  header-h: "4.5rem"
  gutter: "clamp(1.25rem, 0.6rem + 2.8vw, 2rem)"
  section-y: "clamp(1.375rem, 0.8rem + 2.5vw, 3rem)"
  page-max: "1140px"
  measure: "62ch"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.paper}"
  button-primary-lg:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 28px"
    height: "56px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.ink}"
  button-ghost-hover:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.ink}"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "0"
    height: "44px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "48px"
  input-code:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "56px"
  code-accepted:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "56px"
  select-trigger:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "56px"
  select-content:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "4px"
  select-item:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 40px 0 12px"
    height: "44px"
  select-item-highlighted:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.ink}"
  stepper-indicator:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.full}"
    size: "32px"
  stepper-indicator-active:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.paper}"
  stepper-indicator-completed:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.teal-deep}"
  schema-panel:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "40px"
  schema-station:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.data-lg}"
    rounded: "{rounded.full}"
    size: "36px"
  schema-station-lit:
    backgroundColor: "{colors.teal-tint}"
    textColor: "{colors.ink}"
  schema-station-start:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.teal-deep}"
  schema-station-end:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.paper}"
  reassurance-pill:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  faq-summary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "16px 12px"
    height: "64px"
  faq-toggle:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.teal-strong}"
    rounded: "{rounded.full}"
    size: "32px"
  faq-toggle-hover:
    backgroundColor: "{colors.teal-tint}"
    textColor: "{colors.teal-strong}"
  faq-toggle-open:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.teal-deep}"
  book-panel:
    backgroundColor: "{colors.teal-soft}"
    rounded: "{rounded.xl}"
    width: "460px"
  access-panel:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.2xl}"
    padding: "64px"
  player-poster:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
  player-stage-playing:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.xl}"
  player-control:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    size: "44px"
  video-tile:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.xl}"
    width: "280px"
  video-tile-play:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.teal-deep}"
    rounded: "{rounded.full}"
    size: "56px"
  explore-panel:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "48px"
  header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "{spacing.header-h}"
---

# Design System: EioS Video Companion

## Overview

**Creative North Star: "The Calm Companion"**

The page is a quiet, well-lit reading room next to the book. It has a white ground and ink type. Calm teal-soft panels replace every grey or black surface. One accent, the EioS app teal, marks the path through the page: the step line, the reader's progress, a focus, an arrow. Archivo SemiBold headlines sit over Inter body text. The hero repeats the cover's bold-over-light pairing once. Real objects carry the visuals: the 3D book, the portrait and the video tile. There is no decoration of their own. The page should read as elegant and reassuring for a reader under strain, never institutional and never like a sales page.

Density is low and proportions are even. Every split block shares one 12-column track: the visual takes five columns and the text six, and the visual side alternates down the page so text and graphics carry similar weight. Corners are soft and follow a small scale by role. Lines are rare, 1px and cool. Space and tinted panels do the separating. Depth comes only from lifted objects, which cast one teal-tinted shadow scale.

This revision (v2) follows the client brief: "more elegant, less depressing, more harmonious proportions, with #0ECFBF as the accent". It replaced the earlier world of black 2px frames, red bars, square corners, a grey card and a black video stage. The brand mark, type families, content and page structure carried over unchanged. This is the EioS brand, not New Edge: no violet gradients and none of the agency's own palette. PRODUCT.md also rules out soft wellness clichés, smiling stock photography, testimonial carousels and AI-generated imagery.

**Key Characteristics:**
- White ground, ink (#0A0A0A) for headlines, labels and the primary button. Body text in soft ink.
- One accent family from the app teal: `teal` for fills, strokes and marks, `teal-strong` for text, icons and focus on light grounds, `teal-deep` for things that are dark by nature, and `teal-soft` / `teal-tint` for calm surfaces and selection.
- Red (#FE0101) only in the logo's i-bar and in error states.
- Soft radii by role: 12px controls, 16px floating lists, 24px surfaces and media, 32px for the access panel, and full circles for nodes and pills.
- No frames and no ink lines. Separation comes from 1px cool hairlines, space or a teal-soft panel.
- Two shadow tokens (`shadow-soft`, `shadow-lift`), both teal-tinted, used only on lifted objects.
- Archivo 600 headings, with one 600/300 two-weight H1. Inter body. IBM Plex Mono only for codes and years.
- All copy comes from `lib/content.ts` and renders through `WithBookTitle` / `RichText`.

## Colors

A light, cool palette. Paper and teal-soft make the surfaces, ink makes the type, and the app teal is the only accent.

### Primary
- **App Teal** (`teal`): the accent, used as a fill, line or mark, never as text on a light ground (1.96:1 on white, 1.79:1 on teal-soft). It appears as:
  - the 2px step-schema path and the start station (01)
  - completed stepper discs and their 2px connectors
  - the open FAQ circle, the accepted-code check disc and the video tile's play disc
  - the slider range in the player
  - the arrow of the one primary action (the `signal` button), on ink
  - the 2px underline of links and nav links (a non-text decoration; the link text stays ink)
  - the focus outline on dark surfaces (video tile, player controls), and the 30% halo around a focused field
- **Teal Strong** (`teal-strong`): teal for text, icons and focus on light grounds. 5.41:1 on white, 4.93:1 on teal-soft, 4.42:1 on teal-tint (icons only there). It appears as:
  - the global focus outline and the focused field border
  - the current-section underline in the nav, and link underlines on hover
  - milestone years
  - the hero pills' checks, the feature icons, the poster's lock icon, the FAQ plus and the select's check
  - the hover border of outline buttons and fields (at 60% on fields)
- **Teal Deep** (`teal-deep`): the dark of the system, used only for things that are dark by nature. Paper on it is 12.38:1, and it is 6.30:1 against teal. It appears as:
  - the video tile and a playing video (stage, player ground and control scrim)
  - the active stepper disc and the end station (14)
  - the primary button's hover fill
  - glyphs set on teal: the drawn check, the play icon, the start numeral and the open FAQ ×
  - the hue of both shadow tokens and of the book's page-edge shading

### Secondary
- **Teal Soft** (`teal-soft`): the one tinted surface, replacing every grey. It also backs the `surface-muted`, `secondary`, `muted` and `accent` aliases. It is used for:
  - the hero book panel, step-schema panel, access panel, Explore panel and 404 panel
  - the portrait placeholder, the poster's radial wash, the reassurance pills, the FAQ circle and the lock circle
  - the hover fill of outline and ghost buttons, and the highlighted select option
- **Teal Tint** (`teal-tint`): selection on soft surfaces. It is used for text selection (with ink), the reading head's station fill and the FAQ circle on row hover.

### Tertiary
- **Logo Red / Signal** (`signal`): appears in exactly three places:
  - the logo's i-bar (through `--color-signal`)
  - the border of an invalid field (input or select trigger), whose focus halo turns `signal` at 15%
  - the alert icon beside an error message

  It is 4.02:1 on white and 3.66:1 on teal-soft, so it never sets text.

### Neutral
- **Ink** (`ink`): headlines, labels, link text, FAQ questions, the primary button fill, and the logo's frame and letters on light grounds. 19.8:1 on white, 18.0:1 on teal-soft.
- **Soft Ink** (`ink-soft`): running text, leads, the hero H1's light line, answer text, the select chevron and pill text. 10.86:1 on white, 9.89:1 on teal-soft.
- **Muted Ink** (`ink-muted`): captions, helper text, placeholders, inactive stepper numerals and titles, the masked code, the footer note and the footer's new-tab arrows. 6.90:1 on white, 6.28:1 on teal-soft, 5.63:1 on teal-tint.
- **Paper** (`paper`): the page ground, field and poster fills, waypoint stations, and text on teal-deep.
- **Hairline** (`line`): 1px dividers (milestones, feature rows, FAQ rows, the footer divider, mobile-menu rows), the accepted-code box border, the poster ring and the book cover's inset ring. It is decorative (1.26:1).
- **Field Line** (`line-field`, #7A8E8B): input and select borders only. 3.5:1 on white and 3.2:1 on teal-soft, so a field boundary meets WCAG 1.4.11.
- **Ring Line** (`line-strong`): the outline-button border, the ring around inactive stepper discs and waypoint stations, the stepper connector before completion, disabled field borders and the light slider track. 1.57:1 on white: decorative or paired with a label, never the only boundary of a control.

On teal-deep, secondary text uses paper at 80% (8.5:1). Player hover fills use paper at 10%, and the dark slider track paper at 25%.

### Named Rules
**The Teal-Is-Never-Text Rule.** `teal` (#0ECFBF) never sets text, numerals or thin icons on a light ground. Whenever teal has to be read on paper or teal-soft, use `teal-strong`. `teal` itself is a fill, a 2px stroke, an underline, or a glyph or outline on a dark ground.

**The Red-Is-Error Rule.** Red lives in the logo and in invalid states only: a red field border plus a red alert icon, with the message itself in ink and `role="alert"`. There are no red buttons, bars, marks or focus outlines.

**The Tint-Not-Grey Rule.** Every surface is either paper or teal-soft. There are no grey fills and no black areas. Ink is for type, the primary button and the logo. Teal-deep is reserved for the video tile, a playing video and small deep marks (the active step, the end of the path).

**The Object-Shading Rule.** Gradients appear only where they render light or a physical object:
- the hero panel's inner light: a white radial at 75% over teal-soft
- the poster's radial teal-soft wash
- the player's control scrim: teal-deep at 90% → 45% → transparent
- the book's hinge, sheen and page edges

The book's gradients use fixed alpha stops of existing tokens, inline in `book-mockup.tsx` because they are stops of one object:
- **Page edges (teal-deep, rgb 11 59 56):** the right fore-edge runs from 0.02 to 0.10 and the bottom face from 0.06 to 0.16. Both lie over repeating stripes of 2px paper and 1px `line`, so the page block is shaded in the same hue as `shadow-lift`.
- **Hinge (ink, rgb 10 10 10):** 0.07 at the spine, a 0.09 groove at about 55%, then 0.02, followed by a white highlight at 0.5.
- **Sheen:** white at most 0.06 from the upper left, with an ink fall-off of 0.035 at the lower right.

This ramp is not a palette: no other component writes rgba values. The tokenised form of the same stops is `color-mix(in srgb, var(--teal-deep) N%, transparent)`.

## Typography

**Display Font:** Archivo (fallback Inter, ui-sans-serif)
**Body Font:** Inter (fallback ui-sans-serif, system-ui), with `cv11` and `ss01` enabled
**Label/Mono Font:** IBM Plex Mono 400 (fallback ui-monospace)

**Character:** A semibold grotesque set slightly open for statements, over a neutral, very legible text face. The weight is calmer than a bold, so headlines no longer outweigh the graphics beside them.

### Hierarchy
- **Display** (600, 32–52px fluid, 1.08, −0.022em): the hero H1's first line, "Your companion video". From `lg` it never wraps (about 466px wide at 1024px and 514px at 52px, inside a 547–652px column). On phones the last two words are joined by a no-break space, so the line never ends on an orphan.
- **Display Light** (300, same size, `ink-soft`, 4px below): the H1's second line, "to „Angst? Und weg!“".
- **Headline** (600, 26–36px fluid, 1.15, −0.016em): section H2s, the 404 heading and the mobile-menu rows (set solid there).
- **Title** (600, 19–22px fluid, 1.3, −0.01em): the Explore heading and the closing statement under "What is EioS?", where each sentence is kept whole.
- **Lead** (400, 18–21px fluid, 1.6, `ink-soft`): opening paragraphs in the hero (max 36rem), the about definition, the access intro and the 404 page.
- **Body** (400, 17px, 1.7): running text, capped at 62ch. FAQ questions use Inter 600 at 17px (18px from `sm`) with a 24px line height. Feature labels and the about initials also use Inter 600.
- **Label** (500, 15px, 1.375): form labels, nav links and button text (14px on `sm` buttons, 16px on `lg`). Stepper titles and select options use 14–15px medium.
- **Caption** (400, 14px, 1.5, `ink-muted`): figure captions, helper text, pills, disclaimers, the footer and the access return note.
- **Data** (Inter 500, 13px, 1.5, +0.02em, tabular figures): schema numerals on phones and small poster lines on phones. This is a size step, not a typeface: the masked code uses the same size in Plex Mono.
- **Data Large** (Inter 500, 16px, 1, tabular figures): schema numerals from `sm`. Stepper numerals are Inter 500 at 14px, tabular. Player timecodes are Inter at 13px, tabular, in paper at 80%.
- **Code** (Plex Mono 400, 18px, 0.14em): the access-code field.
- **Mono** (Plex Mono 400, 14px, 1.5, `teal-strong`): milestone years. The masked code is Plex Mono at 13px, 0.08em, tabular, in `ink-muted`.

Headings (h1–h3) default to Archivo 600 in ink with `text-wrap: balance`, and paragraphs use `pretty`. `cn()` uses `extendTailwindMerge` with the custom scale (`display`, `h2`, `h3`, `lead`, `body`, `caption`, `data`, `data-lg`), so size and colour classes never cancel each other. Always merge classes through `cn()`.

### Named Rules
**The Two-Weight Headline Rule.** The hero H1 is two lines at one size: Archivo 600 in ink over Archivo 300 in soft ink, echoing the cover's bold "ANGST?" over light "UND WEG!". The share card repeats it. No other heading uses it, and no heading is ever set at 700.

**The Mono-Means-Code Rule.** IBM Plex Mono is used for exactly three things: the access-code field, the masked code and the milestone years. Every other figure uses Inter with tabular figures: schema stations, stepper numerals, timecodes and the "14 steps" figure (semibold ink, followed by caption prose).

**The German-Title Rule.** The book title is always „Angst? Und weg!“ with German quotes, marked `lang="de"`, and is never translated on the page. "Barten-Renon" never breaks at its hyphen. `WithBookTitle` / `RichText` handle both, so all copy goes through them.

## Layout

- **Container:** every section sits in `page-container`, `min(100% − 2 × gutter, 1140px)`, centred. The gutter is fluid from 20px to 32px.
- **Section rhythm:** each section has `section-y` padding on top and bottom (22–48px), so adjacent sections sit 44–96px apart. The hero's top padding is `clamp(2.5rem, 6vw, 6rem)`. The Explore panel has 0.6 × `section-y` above it and nothing below, because the footer's top padding (40px, 48px from `md`) sets that gap.
- **In-section rhythm:** 24px from heading to intro, 20px between body paragraphs, 40px between blocks, 16px from a figure to its caption.
- **Panel padding:** 24 / 32 / 40px (schema), 32 / 48px (Explore), 24 / 32 / 48px (404) and 40 / 64px (access), stepping up with `sm`, `md` and `lg`.
- **Breakpoints:** Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280). The header switches to the menu below `md`, and split blocks open at `lg`. The accepted-code box uses a container query at 23rem.
- **Measure:** running text is capped at 62ch, and the hero lead at 36rem.
- **Sticky header:** 72px (`header-h`). Anchor targets use `scroll-padding-top: header-h + 1.5rem`. The FAQ heading sticks at 112px.

**The Shared Track Rule.** Every split block sits on one 12-column grid with 32px gaps (`lg:grid-cols-12 lg:gap-x-8`):
- The visual takes five columns (about 456px at 1440) and sits at the track edge (columns 1–5 or 8–12).
- The text takes six columns, with one empty column between them.
- The two are centred vertically against each other.
- The hero is the one exception at 7/5 with no empty column, so the H1 stays on one line.

The visual changes side from block to block:
- **Hero:** text left (1–7), book panel right (8–12).
- **What is EioS?:** schema panel left (1–5), heading and text right (7–12). The panel spans both text rows.
- **Founder:** text left (1–6), portrait right (8–12), spanning all four text rows.
- **Book & video:** cluster left (1–5), text right (7–12). The text sits in the middle rows of a `1fr / auto / auto / auto / 1fr` grid, which centres it whichever side is taller.
- **Access:** a full-width panel. Inside it, the heading and the stepper share a row from `xl` (6/6, stepper bottom-aligned). From `lg` the code form and the language select sit 7/5. The stage runs full width below.
- **FAQ:** a sticky heading in columns 1–4, the list in 6–12.
- **Explore:** a soft panel with text left and button right from `lg`. It has no logo.

**The One-Order Rule.** Each section has one DOM order that serves both layouts; the grid places it on desktop. Phones read heading → text → visual in the about section and heading → visual → copy elsewhere (founder: heading → portrait → body → milestones → link). Visuals on phones use the column width but never exceed their desktop size (schema ≤460px, portrait ≤400px, book panel ≤460px). Phones keep every panel inset with 24px corners except the access panel, which becomes a full-bleed band: no radius, with the gutter as its inner padding so the stage keeps the full column width.

**The Fixed Stage Rule.** Interactive blocks reserve their size before they get content:
- The player is a fixed 16:9 box from the server render.
- The poster's message area has a fixed height (88px, 112px from `sm`).
- The code form's message slot reserves three lines on phones and two from `sm`.
- The "checking" and "accepted" states share one geometry.
- A pre-paint cookie hint (`data-access-hint`) gives returning readers that geometry immediately.

Layout may move only in response to the reader's own action: on unlock, the player moves up.

## Elevation & Depth

Surfaces are flat and layered by tone: paper, then teal-soft, then paper fields and stations on teal-soft. Shadows exist only for things that are lifted off the page, and both shadow tokens are tinted with teal-deep and offset downward. They are soft, never hard-edged.

### Shadow Vocabulary
- **Soft** (`shadow-soft`: `0 1px 2px rgba(11,59,56,.05), 0 12px 28px -16px rgba(11,59,56,.28)`): small floating things. Used for the select panel, the header once the page has scrolled 8px (or while the mobile menu is open), and the light slider thumb.
- **Lift** (`shadow-lift`: `0 1px 2px rgba(11,59,56,.06), 0 24px 48px -24px rgba(11,59,56,.3)`): objects. Used for the book (on its back plane, so the shadow turns with it), the video tile and the player stage (in every state).
- **Cover ring** (`inset-ring` 1px `line`): separates the white cover from a white or soft ground.

### Named Rules
**The Lifted-Objects Rule.** Only the book, the video tile, the player stage, the open select panel, the slider thumb and the scrolled header have a shadow, and only through `shadow-soft` or `shadow-lift`. Panels, buttons, fields, pills, FAQ rows and the mobile menu stay flat. No ad-hoc shadow values, glows or hard offset shadows.

## Shapes

- **Radius by role:**
  - 12px (`rounded-md`, `--radius`) for controls: buttons, inputs, the select trigger and its options, the accepted-code box, and the FAQ summary's focus shape.
  - 16px (`rounded-lg`) for the floating select panel.
  - 24px (`rounded-xl`, `--radius-surface`) for surfaces and media: the hero book panel, schema panel, portrait, player stage, video tile, Explore panel and 404 panel.
  - 32px (`rounded-2xl`) for the access panel from `sm`.
  - Full circles (`rounded-full`) for every node and pill: stepper discs, schema stations, the FAQ circle, the play disc, the check and lock discs, player controls, the slider thumb and track, and the hero pills.
- **Square on purpose:** the logo keeps its own frame. Full-bleed surfaces have no radius: the header, the mobile-menu sheet, and the access band on phones. The book cover is square, as a printed object.
- **Lines:** 1px only, in `line` for dividers, `line-field` for input and select borders, and `line-strong` for rings. The only 2px marks are teal: the schema path and stepper connectors (round caps), link underlines and the focus outline. There are no frames and no ink-coloured lines.

### Named Rules
**The Bleed-Is-Square Rule.** A surface that runs to the viewport edge is square. A surface inset in the container takes 24px corners (32px for the access panel). Controls take 12px, and nodes are circles.

**The Break-Out Rule.** The book is the only object that leaves its surface: its top 15% rises above the soft hero panel. The share card repeats the gesture. Nothing else overhangs a panel; the video tile overlaps only the book's blank bottom margin.

## Components

### Buttons
The shadcn Button (cva), calm and solid.
- **Shape:** 12px radius, minimum height 44px; `lg` is 56px. Inline padding is 20px (default), 16px (`sm`) or 28px (`lg`). Icons are 1.125em at stroke 1.5.
- **Primary (`default`):** ink with paper text. Hover changes the fill to teal-deep, press moves the button down 1px, and disabled is 45% opacity. Transitions take 200ms with `ease-out-quart`.
- **Signal (`signal` prop):** the page's one primary action per screen. It colours the button's icon (the arrow) app teal on the ink fill; there is no other mark. Signal buttons in use:
  - "Unlock my video" in the hero (`lg`, arrow down, linking to `#access`)
  - the access form's submit button (`lg`)
  - "Watch your video" in the mobile menu (`lg`, full width)
  - "Go to your video" on the 404 page (`lg`)
- **Outline:** paper with a 1px `line-strong` border and ink text. On hover the border turns `teal-strong` and the fill teal-soft. Used for "Official website" (`sm` in the header, `lg` full width in the menu).
- **Ghost:** transparent ink with a teal-soft hover. Used for the mobile "Menu / Close" toggle (with `MenuToggleIcon`, 300ms) and the icon controls built on Button.
- **Link:** ink text with a 2px teal underline at a 0.35em offset, which turns `teal-strong` on hover. It has no height of its own, so consumers add `min-h-11`.
- **Invalid:** `aria-invalid` turns the border red, as on fields.

### Inputs / Fields
All fields share one surface (`fieldSurface`): paper, 12px radius, a 1px `line-field` border and ink text. Border and halo transition over 200ms `ease-out-quart`.
- **Hover:** the border turns `teal-strong` at 60%.
- **Focus (keyboard):** the border turns `teal-strong` and a 3px halo appears in `teal` at 30%. This replaces the global outline, so there is one focus indicator, never two.
- **Invalid (`aria-invalid`):** the border turns `signal`, and on focus the halo becomes `signal` at 15%. Red wins over hover and focus.
- **Disabled:** 50% opacity with the border unchanged.
- **Input:** 48px tall, 16px padding, 16px text, placeholder in `ink-muted`.
- **Code field:** 56px, Plex Mono at 18px with 0.14em tracking. It auto-formats `XXXX-XXXX-XXXX` and keeps the caret steady. While checking, the field is read-only and the submit button uses `aria-disabled` and `aria-busy` (spinner plus "Checking…", progress cursor), so focus stays on it.
- **Error:** ink text with a 16px red alert icon (stroke 1.5) and `role="alert"`, re-announced on each new error. "Not recognised" adds a contact link: ink with a teal underline and a new-tab arrow.
- **Layout:** label, then on phones field / message / action stacked. From `sm` the field and the button (min 192px) share a row, with the message below.
- **Code accepted:** a 56px box with a 1px `line` border on paper. It replaces the form.
  - Contents: a 32px teal disc with a teal-deep check, "Code accepted" (medium, ink) and the masked code (Plex Mono 13px, `ink-muted`).
  - The masked code sits on the right when the box is at least 23rem wide (container query); otherwise it goes on a second line.
  - On a fresh unlock, the check draws itself once (320ms after a 60ms delay) and the box fades in, rising 4px over 200ms.
  - "Use a different code" is a link button (15px, `ink-soft` turning ink on hover) in the submit button's place.
  - The "checking" stand-in has the same geometry: a teal-soft circle with a `line-strong` ring and "Checking…" in `ink-muted`.
- **Select** (shadcn/Radix):
  - The trigger is the same field surface, 56px tall. Its 20px chevron (`ink-soft`, stroke 1.5) turns 180° while the list is open, and the placeholder is `ink-muted`.
  - The panel is the trigger's width with a 16px radius, a 1px `line` border, paper and `shadow-soft`. It opens 4px below with a short fade and slide, up to 20rem tall, with 4px inner padding.
  - Options are 44px tall with 12px corners. The highlighted option is teal-soft. The selected one is medium weight with a `teal-strong` check at the end.
  - Each endonym stays `ink-muted`, with its own `lang` and `dir`.
  - The select is disabled until the code is accepted, with helper text explaining why.
- **Label:** Inter 15px medium in ink, always visible.

### Navigation
- **Header:** sticky, 72px, paper, with no hairline. `shadow-soft` fades in over 300ms once the page has scrolled 8px or the menu is open.
  - Logo: 36px tall (40px from `md`).
  - Links "What is EioS / Meet Michael / Watch your video": 15px medium ink, 44px tall, 32–40px apart. Hover shows a 2px teal underline (0.4em offset). The current section's link keeps the underline in `teal-strong` (`aria-current`, set by an IntersectionObserver).
  - The row ends with an outline `sm` "Official website" button.
- **Mobile menu (<768px):** the ghost toggle opens a full-height, square paper sheet below the header. It fades and slides in over 200ms, and the header's soft shadow divides the two.
  - Rows are 64px tall, set in Archivo 600 at headline size and divided by `line` hairlines. The current row is underlined in `teal-strong`.
  - Below the rows sit the full-width signal "Watch your video" and the outline "Official website".
  - While the menu is open, the rest of the page is inert and scroll-locked. Escape closes it and returns focus. It closes automatically at `md`.
- **Footer:** paper, with no top border; the Explore panel above closes the content.
  - Top row: the logo (28px, with its title) and five links at 15px ink with a 44px minimum height. Hover shows the 2px teal underline. "FAQ" is internal. The other four are external and carry an `ink-muted` new-tab arrow.
  - Phones use a 2-column link grid; from `sm` the links form one row.
  - Below a `line` divider (40px down, 32px padding): the disclaimer on the left in caption `ink-muted`. On the right are the © line and a `<time>` "Last updated" line, right-aligned from `sm`.
- **External links:** always open in a new tab and end with an up-right arrow (stroke 1.75, `aria-hidden`) plus a screen-reader "(opens in a new tab)".

### FAQ
Ghost rows: native `<details>`/`<summary>` divided by cool hairlines. It works without JavaScript, and closed answers stay in the DOM for search and the FAQPage JSON-LD.
- **Summary:** at least 64px tall, 16px vertical padding. The question is Inter 600 ink at 17px (18px from `sm`). The summary has 12px corners, which shape the focus outline, and a 12px bleed on each side.
- **Toggle:** a 32px teal-soft circle holding a 16px `teal-strong` plus (stroke 2).
  - Row hover tints the circle teal-tint.
  - Opening the row turns the circle teal, the glyph teal-deep, and rotates the plus 45° into an × (200ms, `ease-out-quart`).
- **Answer:** body text in `ink-soft` at the 62ch measure, with an optional link button and 24px of space below.
- **Height:** where `::details-content` and `interpolate-size` are supported, the answer animates its height over 280ms. Other browsers open it instantly. Movement is off under reduced motion.
- There are no row numbers.

### Stepper (access progress)
The Origin UI stepper via 21st.dev, re-skinned and read-only.
- **Indicator:** a 32px circle with an Inter 500 tabular numeral at 14px. Colours cross-fade over 300ms. The numeral and the check swap with a short scale.
  - Upcoming: a paper disc, a 1px `line-strong` ring and an `ink-muted` numeral.
  - Active: a teal-deep disc with a paper numeral.
  - Completed: a teal disc with a teal-deep check.
- **Connectors:** 2px, round-capped and of equal length. They are `line-strong` until the step before them is complete, then turn teal.
- **Titles:** 14px medium, ink when active or done and `ink-muted` when upcoming. On phones only the active title is visible. Every step has screen-reader text: "Step n of 3 … (completed)". The row has a fixed 44px minimum height.

### Player Stage & Video Player
- **Stage:** a fixed 16:9 box with 24px corners and `shadow-lift`.
  - **Poster:** every non-playing state (`locked`, `choose`, `loading`, `preparing`, `error`) shares one light poster. It is paper with a 1px `line` ring and a radial teal-soft wash centred slightly above the middle. It holds the ink logo (32px, 40px from `sm`) and one message below it in the fixed-height message area. There is no inner frame.
  - **Messages:** they cross-fade over 500ms (`ease-out-expo`).
    - Locked: a 40px circle (48px from `sm`) in teal-soft with a `teal-strong` lock, then the locked line in `ink-soft`.
    - Choose: one line.
    - Preparing: a medium ink title and an `ink-muted` note.
    - Error: the message and a "retry" link button.
  - **Playing:** only a playing video turns the stage teal-deep. The ring and wash fade out, and the player fades in over 500ms.
- **Player** (Hirael via 21st.dev, loaded lazily once a file exists): a teal-deep ground, switching to ink in full screen.
  - The controls run along the bottom over a scrim from teal-deep at 90% to transparent.
  - Buttons are 44px circular icon buttons in paper, with a paper/10% hover and a teal focus outline.
  - Timecodes are Inter 13px tabular in paper at 80%; "remaining" is hidden on phones.
  - The seek slider has a paper/25% track, a paper/30% buffered bar, a teal range and a borderless paper thumb.
  - When idle (2.5s) the controls fade out over 300ms and the cursor hides.
- **Slider (base skin):** a 4px rounded `line-strong` track, a teal range and a 14px paper thumb with a `line-strong` border and `shadow-soft`. It scales up 10% on hover, and keyboard focus shows a 3px teal ring.
- **Access panel:** teal-soft. On phones it is a full-bleed band: no radius, 40px vertical padding, gutter-wide sides. From `sm` it is inset with 32px corners and 40px padding (64px from `lg`).
  - Order: heading and intro, stepper, code form and language select, stage, then a caption `ink-muted` return note.

### Step Schema (signature)
The 14 EioS steps as one path on a soft panel.
- **Panel:** teal-soft, 24px corners, padding 24 / 32 / 40px. It is at most 460px on phones and fills the five-column visual track from `lg`.
- **Grid:** a 7 × 2 grid of square cells that is invisible; there are no frames or walls.
- **Path:** a 2px teal line with round caps and joins (non-scaling stroke). It snakes through the station centres 01→07, down, then 08→14. Corners and ends sit under the opaque stations, so only the connectors between circles show.
- **Stations:** circles of 28px on phones (13px numerals) and 36px from `sm` (16px numerals), with Inter 500 tabular figures.
  - Start (01): teal with a teal-deep numeral.
  - End (14): teal-deep with a paper numeral.
  - Waypoints: paper with a 1px `line-strong` ring and an `ink-soft` numeral.
- **Reading head:** the first time the schema is 40% visible, the waypoints light up in path order. Each gets a teal ring, a teal-tint fill and an ink numeral. They start 90ms apart, hold for 280ms, fill in 100ms and release over 300ms (`ease-out-expo`). It is skipped under reduced motion. The static schema renders without JavaScript.
- **Figcaption:** 24px below (32px from `sm`). It holds the name (medium, ink), the figure "14 steps" (Inter semibold ink, tabular) followed by caption prose in `ink-soft`, and a caption note in `ink-muted`.
- **Accessibility:** step names are deliberately not shown. A list `aria-label` and a per-station "Step n" keep it readable by screen readers.

### Book Mockup
The real cover raster as a 3D book, after Vercel Geist's "Book" pattern via 21st.dev.
- **At rest:** the cover is unrotated, so the raster stays crisp and square.
  - A `preserve-3d` body has right and bottom page faces running back by the book's depth: 22/28px for `lg` and 16/20px for `sm`.
  - The perspective is 1100px for `lg` (900px for `sm`), with its origin far below and to the right, so the pages show as thin edges (≈6px right, ≈4px bottom).
  - The page faces, hinge and sheen are shaded as described in the Object-Shading Rule. A 1px `line` inset ring outlines the cover.
- **Hover (fine pointer and motion-safe only):** the book turns −16° on the Y axis and the vanishing point moves to mid-height (600ms, `ease-out-expo`). The `shadow-lift` on the back plane and the page faces turn with it. Touch devices and reduced-motion users never see the turn.
- **Hero (framed):** the book stands on a teal-soft panel (at most 460px wide, 24px corners) with a faint white radial light behind its upper part.
  - The book is 65.22% of the panel width, capped at 300px.
  - Its top 15% rises above the panel's top edge. The air at the sides and below is equal (17.39% of the panel width).
  - A caption sits 16px below, centred, in caption `ink-muted`.
- **Book & video cluster:** the book is 180px wide (220px from `sm`).
  - A teal-deep 16:9 video tile, 220px wide (280px from `sm`), with 24px corners and `shadow-lift`, overlaps the book's lower right. It crosses only the cover's blank bottom margin (about 12–14px).
  - The tile has the white logo top left and a 56px teal play disc with a teal-deep filled play icon. The disc turns paper and scales up 4% on hover or focus.
  - Its focus outline is teal, drawn 4px inside. The tile links to `#access`.
  - The cluster measures 280 × 398px on phones and 420 × 494px from `sm`.

### Hero
- **H1:** two weights (see Typography).
- **Lead:** in `ink-soft`, max 36rem, 24px below the H1.
- **Actions:** 40px below the lead: the signal `lg` "Unlock my video" (teal arrow down) and the link "What is EioS?" (arrow right).
- **Reassurance:** 24px below the actions, the items "Included with your book" and "No account needed" sit in calm pills. Each pill is teal-soft with a full radius and 4/12px padding, in caption `ink-soft`, with a 14px `teal-strong` check (stroke 2). They have no separators. The list keeps `role="list"`.
- **Visual:** the framed book (see Book Mockup).

### Founder Figure & Milestones
- **Portrait:** 344:397, up to 400px wide, 24px corners, on a teal-soft placeholder, shown as supplied (no filter). The figcaption sits 16px below: the name (medium, ink) over the role (caption, `ink-muted`). There is no rule.
- **Milestones:** two columns (4.5rem / 1fr) between `line` hairlines, with 16px vertical padding. Years are Plex Mono 14px in `teal-strong` and use `<time>` only for four-digit years. The text is `ink-soft`.
- **Feature rows** (book section): a `line` rule above each row with 16px padding, a 20px `teal-strong` line icon at stroke 1.5, and an Inter 600 ink label. They form two columns from `sm`, one at `lg` and two again from `xl`. A caption-size `ink-muted` disclaimer follows the body text.
- **About initials:** the words that spell EioS keep their first letter semibold ink through `::first-letter`, so each word stays one text node.

### Explore Panel
A quiet closing panel:
- teal-soft, 24px corners, 32px padding (48px from `md`)
- a title-size H2, then one sentence in `ink-soft`
- a primary (non-signal) button to the official website, with the new-tab arrow
- from `lg`, text left and button right, centred vertically; on phones the button is full width and may wrap
- no logo and no rules

### Other Surfaces
- **404:** the logo (40px), then a teal-soft panel (max 40rem, 24px corners). The panel holds an H1 at headline size ("Page not found"), a lead and the signal `lg` "Go to your video" (teal arrow right; full width on phones). The page is vertically centred and not indexed.
- **Share card** (`app/opengraph-image.png`, 1200 × 630):
  - Left: the logo and the two-weight Archivo 600/300 headline in ink and soft ink, with a muted subline.
  - Right: the cover breaking out of a rounded teal-soft panel, with a soft teal-tinted shadow.
- **Non-visual outputs:** `robots` (mode-dependent), `sitemap`, `/llms.txt` and the JSON-LD `@graph` are generated from `lib/content.ts`. They carry no visual tokens but must mirror the visible copy.

### Motion
- **Entrance:** the hero actions block (with the pills) and the book panel rise once by 14px with a fade (`rise`, 0.9s, `ease-out-expo`). The actions start at +120ms; the book starts at +200ms and lasts 1.2s. The H1 and lead render immediately.
- **Confirmations:** the schema's reading head, the drawn check and settling box on unlock, the FAQ height and plus-to-× turn, the tile's play disc, and the book's hover turn (see each component).
- **State transitions:**
  - 200ms `ease-out-quart` for buttons, fields, the select chevron and the FAQ circle
  - 150ms for select options and the slider thumb
  - 300ms for the stepper, the header shadow, the menu icon and the player's idle fade
  - 500ms `ease-out-expo` for poster cross-fades and the stage's turn to teal-deep
  - 200ms fade and slide for the mobile menu
- **Reduced motion:** the reading head, the check draw and the book turn never start, and smooth scrolling is off. All other animations and transitions shrink to 0.01ms. Every state is complete without motion.

### Imagery
Only real supplied assets are used:
- The covers are 356 × 566 rasters, never rendered wider than 300 CSS px.
- The portrait is 688 × 794, shown up to 400px wide.
- The logo is a measured vector reconstruction pending the official master. It uses ink on light grounds and paper on teal-deep, and its bar is always signal red.
- Nothing is generated or stock: no testimonials, no practice photos, no invented step names.
- Icons are Lucide line icons (stroke 1.5; 1.75 for new-tab arrows and the play icon; 2 for small checks), always `aria-hidden` next to a text label.

### Provenance
- **shadcn/ui (new-york, Radix):** Button, Input, Label, Select and Slider. They are re-skinned through the semantic variables in `app/globals.css`:
  - `--radius` 0.75rem and `--radius-surface` 1.5rem
  - `--primary` = ink
  - `--secondary`, `--muted` and `--accent` = teal-soft
  - `--border` = line and `--input` = line-strong
  - `--ring` = teal-strong and `--destructive` = signal
- **21st.dev:** the MIT-licensed sources are credited in their file headers:
  - the header pattern, `MenuToggleIcon` and `useScroll` (efferd "Header 1")
  - the Stepper (Origin UI)
  - the Video Player (Hirael)
  - the 3D "Book" model (Vercel Geist pattern)

  The v2 skin also takes its patterns, not its code, from the 21st "Centered Serif Hero" (a soft wash behind the visual, calm pills), "Basic Stepper" (circular nodes) and the ghost-accordion FAQ.
- **Brand primitives:** `Logo`, `BookMockup`, `NewTabIndicator`, `WithBookTitle` / `RichText` and `fieldSurface`. `SignalMark` was removed in v2 along with the red bars. New components should compose these primitives and the tokens instead of adding colours, radii, shadows or copy of their own.

## Do's and Don'ts

### Do:
- **Do** build every surface from paper and teal-soft. Keep teal-deep for the video tile, a playing video and small deep marks (the active step, the end station).
- **Do** mark the single primary action on a screen with the `signal` button: ink fill, teal arrow.
- **Do** use `teal-strong` for any teal text, icon or focus on light grounds, and `teal` for fills, 2px strokes, underlines and glyphs on dark.
- **Do** choose the radius by role: 12px controls, 16px floating lists, 24px surfaces and media, 32px for the access panel, circles for nodes and pills. Keep full-bleed surfaces square.
- **Do** separate with space or a teal-soft panel first, and with a 1px `line` hairline only when a list needs rows.
- **Do** use `shadow-soft` and `shadow-lift` for lifted objects only.
- **Do** place every split block on the shared 12-column track: the visual in five columns at the track edge, the text in six, centred vertically, with the visual side alternating down the page.
- **Do** keep touch targets at least 44px tall and labels always visible. Show errors as ink text with a red alert icon, a red field border and `role="alert"`.
- **Do** give fields one focus indicator: a `teal-strong` border and a 3px teal halo at 30%. Everything else uses the global 2px `teal-strong` outline at a 3px offset, switching to `teal` on dark surfaces.
- **Do** reserve the final size of any block that changes state: the 16:9 stage, fixed message areas and shared skeletons.
- **Do** put new sections in `page-container` with `section-y`, cap prose at 62ch, and keep one DOM order for phones and desktop.
- **Do** take all copy from `lib/content.ts`, render it through `WithBookTitle` / `RichText`, and merge classes through `cn()`.
- **Do** open external links in a new tab with the new-tab indicator.

### Don't:
- **Don't** draw 2px frames, boxes around figures, or any ink or black hairline.
- **Don't** set text, numerals or thin icons in `teal` (#0ECFBF) on a light ground (1.96:1 on white).
- **Don't** use red anywhere but the logo's i-bar and invalid fields: no red bars, buttons, marks or focus.
- **Don't** add grey surfaces, black areas or new hues. A tinted surface is teal-soft.
- **Don't** add eyebrow or kicker labels above headings, decorative section or row numbers, gradient text, coloured border-left accents, or cards used as structure.
- **Don't** use hard offset shadows, glows or ad-hoc shadow values, and don't put shadows on panels, fields, buttons or pills.
- **Don't** write raw hex or rgba colours in components. Use the token classes or `var(--…)`. The book model's gradient stops are the one documented exception.
- **Don't** set headings at 700, and don't use the two-weight 600/300 headline outside the hero and the share card.
- **Don't** use IBM Plex Mono for anything but the code field, the masked code and milestone years.
- **Don't** translate or break the German book title, or break "Barten-Renon" at its hyphen.
- **Don't** use stock, staged or AI-generated imagery, testimonials or invented step names. Until print-quality files arrive, don't render a cover raster wider than 300px.
- **Don't** ship hover-only or motion-only effects. Gate them behind a fine pointer and `prefers-reduced-motion`.
