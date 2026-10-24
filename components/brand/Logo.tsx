import { useId, type JSX } from "react";

/**
 * EioS primary logo: wordmark in a frame with the red i-bar.
 *
 * Vector reconstruction of the brand-book master (Arial Bold outlines,
 * frame and bar measured from the supplied raster). Path data is identical
 * to public/brand/eios-logo.svg.
 *
 * Frame and letters use `currentColor` (set color to #0A0A0A on light
 * surfaces, #FFFFFF on dark ones). The bar uses `--color-signal`
 * and falls back to #FE0101.
 *
 * Size it with CSS height (e.g. className); width follows the viewBox.
 */

export const LOGO_VIEWBOX = "0 0 1000 424.13";

const FRAME_D =
  "M357.32 0H0V424.13H1000V0H434.36V26.48H973.52V397.64H26.48V26.48H357.32Z";

const LETTERS_D =
  "M155.03 324.33V100.64H328.79V138.48H202.34V188.07H320V225.76H202.34V286.64H333.27V324.33ZM373.38 324.33V162.29H418.3V324.33ZM455.25 241.02Q455.25 219.66 466.28 199.67Q477.31 179.68 497.53 169.15Q517.75 158.62 542.69 158.62Q581.22 158.62 605.83 182.5Q630.45 206.38 630.45 242.85Q630.45 279.62 605.59 303.81Q580.74 328 543.01 328Q519.67 328 498.49 317.92Q477.31 307.85 466.28 288.4Q455.25 268.94 455.25 241.02ZM501.29 243.31Q501.29 267.42 513.28 280.24Q525.27 293.05 542.85 293.05Q560.43 293.05 572.34 280.24Q584.25 267.42 584.25 243Q584.25 219.2 572.34 206.38Q560.43 193.57 542.85 193.57Q525.27 193.57 513.28 206.38Q501.29 219.2 501.29 243.31ZM654.92 251.55 700.96 247.28Q705.12 269.4 717.83 279.78Q730.54 290.15 752.12 290.15Q774.98 290.15 786.56 280.92Q798.15 271.69 798.15 259.33Q798.15 251.4 793.28 245.83Q788.4 240.26 776.25 236.14Q767.94 233.39 738.37 226.37Q700.32 217.37 684.98 204.25Q663.4 185.78 663.4 159.23Q663.4 142.14 673.55 127.27Q683.7 112.39 702.8 104.61Q721.9 96.82 748.92 96.82Q793.04 96.82 815.34 115.29Q837.64 133.75 838.76 164.57L791.44 166.56Q788.4 149.32 778.41 141.76Q768.42 134.21 748.44 134.21Q727.82 134.21 716.15 142.3Q708.64 147.48 708.64 156.18Q708.64 164.12 715.67 169.76Q724.62 176.93 759.15 184.72Q793.68 192.5 810.22 200.81Q826.77 209.13 836.12 223.55Q845.47 237.97 845.47 259.18Q845.47 278.4 834.28 295.19Q823.09 311.97 802.63 320.14Q782.17 328.3 751.64 328.3Q707.2 328.3 683.38 308.69Q659.56 289.09 654.92 251.55Z";

const BAR_D = "M373.38 0H418.3V136.61H373.38Z";

type LogoProps = {
  className?: string;
  /** Accessible name. Defaults to "EioS". Ignored when decorative. */
  title?: string;
  /** Hide from assistive tech, e.g. when a visible text label sits next to it. */
  decorative?: boolean;
};

export function Logo({
  className,
  title = "EioS",
  decorative = false,
}: LogoProps): JSX.Element {
  const titleId = useId();
  const a11y = decorative
    ? ({ "aria-hidden": true, focusable: "false" } as const)
    : ({ role: "img", "aria-labelledby": titleId } as const);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={LOGO_VIEWBOX}
      preserveAspectRatio="xMidYMid meet"
      className={className}
      style={{ display: "block" }}
      {...a11y}
    >
      {decorative ? null : <title id={titleId}>{title}</title>}
      <path fill="currentColor" d={FRAME_D} />
      <path fill="currentColor" d={LETTERS_D} />
      <path
        fill="#FE0101"
        style={{ fill: "var(--color-signal, #FE0101)" }}
        d={BAR_D}
      />
    </svg>
  );
}
