---
name: EioS Video Companion
description: Explanation-first companion page for readers of „Angst? Und weg!“, built from the EioS logo's grammar of a black frame cut by one red mark.
colors:
  ink: "#0a0a0a"
  paper: "#ffffff"
  signal: "#fe0101"
  ink-soft: "#3d3d3d"
  ink-muted: "#5a5a5a"
  surface-muted: "#f4f4f4"
  line: "#e3e3e3"
typography:
  display:
    fontFamily: "Archivo, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.05rem, min(1.2rem + 3.6vw, 5.2vw), 3.75rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.028em"
  display-light:
    fontFamily: "Archivo, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.05rem, min(1.2rem + 3.6vw, 5.2vw), 3.75rem)"
    fontWeight: 300
    lineHeight: 1.04
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Archivo, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.875rem, 1.35rem + 2vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Archivo, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.1875rem, 1.1rem + 0.35vw, 1.375rem)"
    fontWeight: 700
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
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.02em"
  data-lg:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  none: "0px"
spacing:
  stack-sm: "16px"
  stack-md: "24px"
  stack-lg: "40px"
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
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ink-soft}"
    textColor: "{colors.paper}"
  button-primary-lg:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "56px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-inverse:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "44px"
  button-inverse-hover:
    backgroundColor: "{colors.surface-muted}"
  button-ghost-hover:
    backgroundColor: "{colors.surface-muted}"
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
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "48px"
  input-code:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "56px"
  code-accepted:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "56px"
  select-trigger:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "56px"
  select-item:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "0 44px 0 16px"
    height: "44px"
  select-item-highlighted:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  stepper-indicator:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.data}"
    rounded: "{rounded.none}"
    size: "32px"
  stepper-indicator-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  faq-summary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "16px 0"
    height: "56px"
  access-card:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "64px"
  player-stage:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "{spacing.header-h}"
---

# Design System: EioS Video Companion

## Overview

**Creative North Star: "The Cut Frame"**

The page is organised by the EioS logo: a thin black frame with one red bar set into a gap in its top edge. Every structural figure is a square black frame or rule on white. The only colour is that red bar, used as a mark and never as a surface. Type follows the book cover: Archivo Bold over Archivo Light. The result reads like a calm, serious instruction sheet, not a wellness landing page. It has generous white space, one column of thought at a time, and real objects (the book, the portrait, the logo) instead of decoration.

Density is low and the rhythm is even. Sections sit in a single 1140px container with fluid gutters. Wide screens split into two asymmetric columns, and phones stack heading → visual → copy. The one tinted surface is the light-grey access card, which is where the page leads. Inside it, the video stage is the one large black area.

This project uses the EioS brand, not New Edge. The agency's teal palette, violet gradients and rounded cards do not apply here. The direction contract and PRODUCT.md also reject soft gradients, smiling stock photography, testimonial carousels and AI-generated imagery.

**Key Characteristics:**
- White ground, #0A0A0A ink, square corners everywhere (radius 0).
- One red signal (#FE0101), drawn as a 4–5px bar flush with a frame's top edge, never overshooting. At most one red action per screen.
- 2px ink frames for figures derived from the logo, 1px ink for controls and rules, 1px #E3E3E3 hairlines for dividers.
- Archivo 700/300 headlines, Inter body, IBM Plex Mono only for data.
- Flat surfaces. Only physical objects (the 3D book, the video tile) and the scrolled header cast shadows.
- Motion is limited to the hero entrance, the step schema's reading head and a few state confirmations, all of which drop out under reduced motion.
- All copy comes from `lib/content.ts` and renders through `WithBookTitle` / `RichText`.

## Colors

A monochrome system of ink on paper. One red mark carries all the colour.

### Primary
- **Logo Red / Signal** (`signal`): the i-bar from the logo. It appears in exactly these places:
  - the 5px bar on the signal button
  - the 4px bar on the active stepper step
  - the bar in cell 01 of the step schema
  - inside the logo itself
  - the 2px focus outline
  - the border of a field in its invalid state

  Its contrast is 4.02:1 on white and 4.92:1 on ink.

### Neutral
- **Ink** (`ink`): headlines, emphasis, all frames and control borders (including focused fields), the primary button fill, the video stage, the schema's terminal square and text selection. 19.8:1 on white.
- **Paper** (`paper`): the page ground, field fills and text on ink.
- **Soft Ink** (`ink-soft`): running text, the light second line of the hero H1, lead paragraphs and primary-button hover. 10.86:1 on white, 9.88:1 on the access card.
- **Muted Ink** (`ink-muted`): captions, helper text, placeholders, the reassurance line, inactive stepper numerals, the masked code and footer notes. 6.9:1 on white, 6.27:1 on the access card.
- **Access Grey** (`surface-muted`): the access card ground, the ghost/inverse hover fill and the portrait placeholder.
- **Hairline** (`line`): the header bottom, FAQ and milestone rules, the footer's inner divider, mobile-menu rows and the accepted-code box. It is decorative only (1.28:1) and never the sole boundary of an input.

On the black stage, text uses paper at 80% opacity for messages (12.6:1) and 70% for secondary lines (9.8:1).

### Named Rules
**The One Red Rule.** Red is a mark, never an area. Each screen has at most one red action. While the red "Unlock my video" button is visible, the stepper's red bar is switched off (`showMark`). Focused fields keep an ink border, so the focus outline is the only red shape around them.

**The Red-Is-Never-Text Rule.** No text, icon or link is ever red. Errors use ink text, a line alert icon and `role="alert"`, with a red border on the invalid field.

**The No-New-Hues Rule.** Every neutral is a tint of ink. Gradients are allowed only where they do a job: the scrim under the video controls, and the hinge, sheen and page-edge shading that render the book as an object.

## Typography

**Display Font:** Archivo (fallback Inter, ui-sans-serif)
**Body Font:** Inter (fallback ui-sans-serif, system-ui), with `cv11` and `ss01` enabled
**Label/Mono Font:** IBM Plex Mono 400 (fallback ui-monospace)

**Character:** A tight, heavy grotesque for statements over a neutral, highly legible text face. The mono face marks anything that is a code, a count or a date.

### Hierarchy
- **Display** (700, ~33–60px fluid, 1.04, −0.028em): the hero H1's first line, "Your companion video". At `lg` it never wraps, and on phones the last two words are joined by a no-break space so the line never ends on an orphan.
- **Display Light** (300, same size, `ink-soft`): the H1's second line, "to „Angst? Und weg!“".
- **Headline** (700, 30–44px fluid, 1.08, −0.022em): section H2s, the 404 heading and the mobile-menu rows.
- **Title** (700, 19–22px fluid, 1.3, −0.01em): small headings such as the Explore band title. It is set at 600 for the closing statement under "What is EioS?", where each sentence is kept whole.
- **Lead** (400, 18–21px fluid, 1.6, `ink-soft`): opening paragraphs (hero, about definition, access, 404).
- **Body** (400, 17px, 1.7): running text, capped at 62ch. FAQ questions use Inter 600 at 17px (18px from `sm`) with a 24px line height.
- **Label** (500, 15px, 1.375): form labels, nav links and button text (16px on large buttons).
- **Caption** (400, 14px, 1.5, `ink-muted`): figure captions, helper text, the reassurance line, disclaimers and the preview tag (500).
- **Data** (Plex Mono 400, 13px, 1.5, +0.02em): years, stepper numerals, the masked code (0.08em, tabular figures), timecodes and schema numerals on phones.
- **Data Large** (Plex Mono 400, 16px, 1): schema numerals from `sm`. The code field is Plex Mono at 18px with 0.14em tracking.

Headings (h1–h3) default to Archivo 700 in ink with `text-wrap: balance`. Paragraphs use `pretty`. `cn()` uses `extendTailwindMerge` with the custom scale (`display`, `h2`, `h3`, `lead`, `body`, `caption`, `data`, `data-lg`). This stops size classes and colour classes from cancelling each other, so always merge classes through `cn()`.

### Named Rules
**The Two-Weight Headline Rule.** The hero H1 is two lines at one size: Archivo Bold in ink over Archivo Light in soft ink. This echoes the cover's bold "ANGST?" over light "UND WEG!". The share card repeats the pattern, but no other on-page heading uses it.

**The Mono-Means-Data Rule.** IBM Plex Mono is used only for codes, step numbers, years, counts and times. In mixed strings only the figure is mono: in "14 steps · one fixed order", only "14 steps" is mono.

**The German-Title Rule.** The book title is always „Angst? Und weg!“ with German quotes, marked `lang="de"`, and is never translated on the page. "Barten-Renon" never breaks at its hyphen. Both are handled by `WithBookTitle` / `RichText`, so all copy goes through them.

## Layout

- **Container:** every section sits in `page-container`, `min(100% − 2 × gutter, 1140px)`, centred. The gutter is fluid from 20px to 32px.
- **Section rhythm:** each section has `section-y` padding on top and bottom (22–48px), so adjacent sections sit 44–96px apart. The hero's top is `clamp(2.5rem, 6vw, 6rem)`. The Explore band has 0.6 × `section-y` above it and nothing below, because its bottom rule is the footer's divider.
- **In-section rhythm:** 24px from heading to intro, 20px between body paragraphs, 40px between blocks, 16px from figure to caption.
- **Grids at `lg` (1024px):**
  - Hero: 7/5 columns (≈60/40) with a 48px gap.
  - "What is EioS?": `11fr 9fr` (55/45) with a 64px gap. The H2 gets its own row, and the schema's frame aligns with the cap height of the definition's first line.
  - Founder: text in columns 1–6, portrait in 8–12.
  - Book & video: 6/6.
  - Access card: header 6/6, then form 7/5.
  - FAQ: a sticky H2 in 4 columns, items in 8.
  - Explore: `auto 1fr auto`.
- **Below `lg`:** everything stacks heading → visual → copy, using one DOM order. The header switches to the menu below `md` (768px). Footer links form a 2-column grid on phones and a single row from `sm`.
- **Breakpoints:** Tailwind defaults (`sm` 640, `md` 768, `lg` 1024).
- **Measure:** running text is capped at 62ch, and the hero lead at 36rem.
- **Sticky header:** 72px (`header-h`). Anchor targets use `scroll-padding-top: header-h + 1.5rem`.

**The Fixed Stage Rule.** Interactive blocks reserve their size before they get content.
- The player is a fixed 16:9 from the server render.
- Message slots reserve 2–3 lines.
- The "checking" and "accepted" states share one geometry.
- A pre-paint cookie hint (`data-access-hint`) gives returning readers that geometry immediately.

Layout may move only in response to the reader's own action: on unlock, the player moves up.

## Elevation & Depth

The system is flat. Depth comes from frames, the black stage against the grey card, and real objects that cast real shadows.

### Shadow Vocabulary
- **Object, large** (`0 30px 60px -30px rgba(10,10,10,.45), 0 4px 3px -3px rgba(10,10,10,.35)`): the hero book. The shadow sits on the book's back plane, so it turns with the book.
- **Object, small** (`0 22px 44px -24px rgba(10,10,10,.45), 0 4px 3px -3px rgba(10,10,10,.3)`): the small book. The video tile uses only the first layer.
- **Header scrolled** (`0 8px 24px -20px rgba(10,10,10,.35)`): applied after 8px of scroll.
- **Cover hairline** (`inset 0 0 0 1px rgba(10,10,10,.08)`): separates the white cover from the white page.

### Named Rules
**The Objects-Cast-Shadows Rule.** Only physical things (the book and the video tile) and the scrolled header have shadows. Cards, buttons, fields, menus, FAQ items and the stage stay flat.

## Shapes

- **Corners:** square everywhere. `--radius` is 0, all of shadcn's radius tokens map to it, and the codebase has no `rounded-*` utility.
- **Line weights:**
  - 2px ink for frames that come from the logo: the hero cover frame and the step-schema outline.
  - 1px ink for controls and structural rules: buttons, fields, the select panel, the Explore band's top and bottom rules, the rules above features and figcaptions, and the schema path.
  - 1px `line` for dividers.
- **The red mark:** a narrow vertical bar, 5px wide on buttons and the schema and 4px on the stepper. Its top is flush with the outer top edge of its frame.

### Named Rules
**The Cut Frame Rule (signature).** The red bar sits flush with the frame's top edge, inside a gap in the frame, and never overshoots it. The logo's 2px frame stops about 16 units either side of the bar. Cell 01 of the schema reproduces this with a 9px paper gap in its 2px frame. On filled shapes, the bar sits flush with the top edge:
- On signal buttons, it sits over the first letter of the label (its left offset equals the button's inline padding), like the logo's i-bar over its stem. It is 12px tall on default and sm buttons and 17px on lg.
- On the active stepper square, it sits 4px from the left and is 30% of the square's height.

**The Break-Out Rule.** The book is the only thing that leaves its frame. Its top ~15% rises above the 2px frame (frame width = 1.45 × book width). The mark cuts the frame and the object breaks out of it. Don't swap the two gestures.

**The Two-Line-Weights Rule.** Use 2px for frames that echo the logo and 1px for everything else. Never introduce a third ink weight.

## Components

### Buttons
The shadcn Button (cva). Square, flat and confident.
- **Shape:** square (0). Minimum height 44px (`h-11`); large buttons are 56px. Inline padding is 20px (default), 16px (sm) or 28px (lg). Icons are 1.125em at stroke 1.5.
- **Primary (`default`):** ink with paper text. Hover changes the fill to `ink-soft`, press moves the button down 1px, and disabled is 45% opacity. Transitions take 200ms with `ease-out-quart`.
- **Signal (`signal` prop):** adds the red bar through `::before`. Signal buttons left-align their label (`justify-start`) so the bar stays over the first letter at full width. The bar hides while `aria-busy` is set ("Checking…" with a spinner).
  - Signal buttons in use: "Unlock my video" (hero, linking to `#access`), "Unlock my video" (the submit button in the access form), "Watch your video" (mobile menu) and "Go to your video" (404).
  - Only one is on screen at a time.
- **Outline:** a 1px ink border on transparent. On hover it fills with ink and the text turns paper. In the mobile menu it also aligns its label left, to match the signal button above it.
- **Inverse / Ghost:** paper fill or transparent, with `surface-muted` on hover. The ghost style is used for the mobile "Menu / Close" toggle.
- **Link:** ink text with a 1px underline at a 0.3em offset that becomes 2px on hover. Minimum height 44px.

### Inputs / Fields
- **Input:** 48px, paper fill, 1px ink border, square, placeholder in `ink-muted`.
  - Focus: the border stays ink and the global 2px red outline (3px offset) appears.
  - Invalid (`aria-invalid`): the border turns red.
- **Code field:** 56px, Plex Mono at 18px with 0.14em tracking. It auto-formats `XXXX-XXXX-XXXX` and keeps the caret steady. While checking, the field is read-only and the submit button uses `aria-disabled` and `aria-busy`, so focus stays on it.
- **Error:** ink text with a line alert icon and `role="alert"`, re-announced on each new error. The "not recognised" error adds a help link.
- **Code accepted:** a 56px box with a hairline border on paper.
  - The box contains a 32px ink square with a check, "Code accepted", and the masked code (mono data, `ink-muted`). The code sits on the right when the box is at least 23rem wide (a container query); otherwise it goes on a second line.
  - On a fresh unlock, the check draws itself once (320ms after a 60ms delay) and the box fades in, rising 4px over 200ms.
  - "Use a different code" is a link button in the old submit button's place. A neutral "Checking…" stand-in with the same geometry covers returning readers while their session is confirmed.
- **Select** (shadcn/Radix):
  - The trigger matches the input: 1px ink border, 56px tall, an ink chevron at stroke 1.5. Focus shows the outline only, and the invalid state shows a red border.
  - The panel is the trigger's width, with a 1px ink border and no shadow. Options are 44px.
  - The highlighted option inverts to ink. The endonym (`ink-muted`, with its own `lang` and `dir`) turns paper at 75% there.
  - The select is disabled until the code is accepted, with helper text explaining why.
- **Label:** Inter 15px medium in ink, always visible.

### Navigation
- **Header:** sticky, 72px, paper, with a 1px hairline at the bottom and a soft shadow once scrolled.
  - Logo: 36px tall (40px from `md`).
  - Links "What is EioS / Meet Michael / Watch your video": label type, 44px tall, underlined on hover and when they point to the current section (`aria-current`, set by an IntersectionObserver).
  - The row ends with an outline "Visit EioS" button.
- **Mobile menu (<768px):** the ghost toggle ("Menu" / "Close" with a morphing icon) opens a full-height paper panel below the header.
  - Rows are 64px tall, in Archivo Bold at headline size, divided by hairlines. Below them sit a full-width signal "Watch your video" and an outline "Visit EioS".
  - While the menu is open, the rest of the page is inert and scroll-locked. Escape closes it and returns focus. It closes automatically at `md`.
- **Footer:** no top border, because the Explore band's ink rule above it is the divider.
  - Top row: the logo (with its title) and five links. "FAQ" is internal. The other four are external and carry a muted new-tab arrow. Links are 15px with a 44px minimum height.
  - Below a hairline: the disclaimer on the left. On the right are the © line and a `<time>` "Last updated" line, right-aligned from `sm`.
- **External links:** always open in a new tab and end with an up-right arrow (stroke 1.75, `aria-hidden`) plus a screen-reader "(opens in a new tab)".

### FAQ
Native `<details>`/`<summary>` inside a hairline-ruled list. It works without JavaScript, and closed answers stay in the DOM.
- **Summary:** at least 56px tall, with 16px vertical padding. The question is Inter 600, underlined on hover. A 20px plus at stroke 1.5 sits on the right.
- **Open:** the plus's vertical stroke rotates 90° onto the horizontal one and fades, leaving a minus (200ms, `ease-out-quart`). The answer is body text in `ink-soft` at the 62ch measure, with an optional link button and 24px of space below.
- **Height:** where `::details-content` and `interpolate-size` are supported, the answer animates its height over 280ms. Other browsers open it instantly. Both animations are off under reduced motion.

### Stepper (access progress)
The Origin UI stepper via 21st.dev, re-skinned and read-only.
- **Indicator:** a 32px square with a Plex Mono numeral.
  - Inactive: a faded 1px ink border and an `ink-muted` numeral.
  - Active: ink fill, a paper numeral, and the 4px red bar (unless the red button is on screen).
  - Completed: ink fill with a check.
- **Connectors:** 1px, equal length, turning ink once the step is complete.
- **Titles:** on phones only the active title is visible. Every step has screen-reader text: "Step n of 3 … (completed)".

### Player Stage & Video Player
- **Stage:** a fixed 16:9 ink block. Every non-playing state (`locked`, `choose`, `placeholder`, `error`) shares one poster: a 1px paper/20% hairline frame inset 10–20px, the white logo, and one message in a fixed-height slot. Messages cross-fade over 500ms (`ease-out-expo`). Retry is a paper link button.
- **Player** (Hirael via 21st.dev, loaded lazily once a file exists): an ink ground with 44px white icon controls (paper/10% on hover) over a scrim that fades out when idle. The slider has a faint white track, a white range and a square white thumb.
- **Access card:** `surface-muted`, with padding of 40px/20px on phones, 40px from `sm` and 64px from `lg`. On phones the stage runs to the card's edges.

### Step Schema (signature)
The logo frame holding 14 steps as one path.
- **Frame:** a single 2px ink frame around a 7 × 2 grid. There are no walls between cells, so the grid itself is invisible.
- **Path:** a 1px ink line that snakes 01→07, down, then 08→14, stopping short of each numeral's station. Stations are 24px squares on phones and 32px from `sm`.
- **Numerals:** Plex Mono, 13px on phones and 16px (`data-lg`) from `sm`.
- **Start and end:** cell 01 carries the red bar in its frame gap. Cell 14 is the terminal: a permanently filled ink station with a paper numeral, reached by an arrowhead that stops 7px short.
- **Reading head:** the first time the schema scrolls into view (40% visible), each station briefly fills with ink in path order. Stations start 90ms apart, hold for 280ms, fill in 100ms and fade over 300ms.
- **Content and accessibility:** step names are deliberately not shown. The figcaption has a medium-weight name, a mono figure followed by Inter prose, and a caption. A list `aria-label` and a per-cell "Step n" keep it readable by screen readers.

### Book Mockup
The real cover raster as a 3D book. The model comes from Vercel Geist's "Book" pattern via 21st.dev.
- **At rest:** the cover is unrotated, so the raster stays crisp and square to its frame. A `preserve-3d` body has right and bottom page-block faces (lined `paper`/`line` stripes, darker toward the back), 20/23/26px deep at `lg` and 16px at `sm`. The perspective is 1100px (800px at `sm`) with its origin below and to the right, so the pages show as thin edges. A hinge groove and highlight sit near the spine, and a white sheen of at most 6% falls from the upper left.
- **Hover (fine pointer and motion-safe only):** the book turns −16° on the Y axis and the vanishing point moves to mid-height (600ms, `ease-out-expo`). The shadow and page faces turn with it. Touch devices and reduced-motion users never see the turn.
- **`lg` framed** (hero): the book is 220, 250 or 280px wide, breaking out of a 2px ink frame, with a caption below.
- **`sm`** (book & video section): 180px, centred. A black 16:9 video tile overlaps the book's lower right, crossing only its blank bottom margin. The tile has a white logo and a 48/56px square play button with a 1px paper border that inverts on hover and focus. It links to `#access`.

### Hero
- **H1:** two weights (see Typography).
- **Lead:** in `ink-soft`.
- **Actions:** the signal "Unlock my video" button and the link "What is EioS?".
- **Reassurance line:** "Included with your book · No account needed", in caption type and `ink-muted`, 20px below the actions. Each "·" is attached to the item before it, so a wrapped line never starts with a separator.
- **Visual:** the framed book.

### Founder Figure & Milestones
- **Portrait:** grayscale, 344:397, up to 440px wide, on a grey placeholder. The figcaption has a 1px ink rule over the name (medium weight) and the role (caption). While `site.isPreview` is set, a paper tag with a 1px ink border reads "Reference image · final portrait pending approval" (caption, medium).
- **Milestones:** two columns (4.5rem / 1fr). Years are mono ink and use `<time>` only for four-digit years. Text is `ink-soft`, with hairline rules.
- **Feature rows** (book section): a line icon at stroke 1.5 and a semibold label under a 1px ink rule. A caption-size disclaimer follows the body text.

### Explore Band
Quiet closing band: 1px ink rules above and below, the logo (whose own bar is the only red), a title-size heading, a sentence in `ink-soft`, and a primary (non-signal) button to the official website. The button is full width on phones and wraps there.

### Other Surfaces
- **404:** the logo, an H1 at headline size ("Page not found"), a lead, and a signal lg button "Go to your video". It is not indexed.
- **Share card** (`app/opengraph-image.png`, 1200 × 630): the logo, the two-weight headline, a soft-ink subline, and the cover breaking out of a black frame on white.
- **Non-visual outputs:** `robots` (mode-dependent), `sitemap`, `/llms.txt` and the JSON-LD `@graph` are generated from `lib/content.ts`. They carry no visual tokens but must mirror the visible copy.

### Motion
- **Entrance:** the hero actions block (with the reassurance line) and the framed book rise once by 14px with a fade (`rise`, 0.9s, `ease-out-expo`). The actions start at +120ms; the book starts at +200ms and lasts 1.2s. The H1 and lead render immediately.
- **Confirmations:** the schema's reading head, the drawn check and settling box on unlock, the FAQ height and plus/minus, and the book's hover turn (see each component).
- **State transitions:** 200ms `ease-out-quart` for buttons and fields; 300ms for the stepper and header shadow; 500ms `ease-out-expo` for poster cross-fades. The mobile menu fades and slides in over 200ms.
- **Reduced motion:** the reading head, the check draw and the book turn never start. Smooth scrolling is off. All other animations and transitions shrink to 0.01ms. Every state is complete without motion.

### Imagery
Only real supplied assets are used. The covers are 356 × 566 rasters, capped at 280 CSS px wide. The portrait is 688 × 794, capped at 440px and shown in grayscale. The logo is a measured vector reconstruction pending the official master. Nothing is generated or stock: no testimonials, no practice photos, no invented step names. Icons are Lucide line icons at stroke 1.5 with round caps, always `aria-hidden` next to a text label.

### Provenance
- **shadcn/ui (new-york, Radix):** Button, Input, Label, Select and Slider. They are re-skinned through the semantic variables in `app/globals.css`: `--radius: 0`; `--primary` and `--input` = ink; `--ring` and `--destructive` = signal; `--border` = line.
- **21st.dev:** the header pattern, `MenuToggleIcon` and `useScroll` (efferd "Header 1"); the Stepper (Origin UI); the Video Player (Hirael); and the 3D "Book" model (Vercel Geist pattern). The MIT-licensed sources are credited in their file headers.
- **Brand primitives:** `Logo`, `BookMockup`, `SignalMark`, `NewTabIndicator` and `WithBookTitle` / `RichText`. New components should compose these primitives instead of adding colours, radii or copy of their own.

## Do's and Don'ts

### Do:
- **Do** build every surface from `ink`, `paper` and the ink tints. Reserve `surface-muted` for a destination block like the access card.
- **Do** mark the single primary action with the signal button, and turn off any other red mark while it is on screen.
- **Do** place the red bar flush with the frame's top edge, 4–5px wide. On a 2px frame it goes in a gap. On buttons it sits over the label's first letter.
- **Do** keep every corner square and use only the two ink line weights (2px for logo frames, 1px for controls and rules), with `line` hairlines for dividers.
- **Do** keep touch targets at least 44px tall and labels always visible. Show errors as ink text with an icon and `role="alert"`.
- **Do** use the global focus mark everywhere: a 2px red outline at a 3px offset, with field borders staying ink.
- **Do** reserve the final size of any block that changes state: the 16:9 stage, fixed message slots and shared skeletons.
- **Do** put new sections in `page-container` with `section-y`, cap prose at 62ch, and stack heading → visual → copy on phones.
- **Do** take all copy from `lib/content.ts`, render it through `WithBookTitle` / `RichText`, and merge classes through `cn()`.
- **Do** open external links in a new tab with the new-tab indicator.

### Don't:
- **Don't** set text, icons or links in red (#FE0101 is 4.02:1 on white), and don't use red as a fill area.
- **Don't** put more than one red action on a screen, and don't turn a field border red on focus.
- **Don't** add rounded corners, card shadows, glows or decorative gradients, or the New Edge teal and violet palette.
- **Don't** let the red bar overshoot the frame. Only the book breaks out of its frame.
- **Don't** use IBM Plex Mono for anything but codes, steps, years, counts and times.
- **Don't** use the two-weight Bold/Light headline anywhere on the page except the hero.
- **Don't** translate or break the German book title, or break "Barten-Renon" at its hyphen.
- **Don't** use stock, staged or AI-generated imagery, testimonials or invented step names. Until print-quality files arrive, don't render a cover raster wider than 280px.
- **Don't** ship hover-only or motion-only effects. Gate them behind a fine pointer and `prefers-reduced-motion`.
