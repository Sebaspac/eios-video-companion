import { ArrowDown, ArrowRight, Check } from "lucide-react";

import { BookMockup } from "@/components/brand/book-mockup";
import { WithBookTitle } from "@/components/brand/book-title";
import { Button } from "@/components/ui/button";
import { content } from "@/lib/content";

const copy = content.hero;

/**
 * Headline and intro render immediately (they are the LCP candidates);
 * the one authored entrance is the actions block and the cover's slower rise.
 */
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

/** No single-word last line: bind the last two words with a no-break space. */
const noOrphan = (text: string) => text.replace(/ (?=\S+$)/, " ");

/*
 * Desktop: text in columns 1–7, the book panel in 8–12 (the page's shared
 * 12-column grid, 32px gaps), centred against each other. At 1440px the
 * panel is ~456px wide with a ~297px book, so text and visual carry a
 * similar optical weight.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="page-container pt-[clamp(2.5rem,6vw,6rem)] pb-[var(--section-y)]"
    >
      <div className="grid items-center gap-y-16 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          {/*
           * Two weights, echoing the cover's bold „ANGST?“ over light „UND WEG!“.
           * If the strong line has to wrap on a narrow phone, the no-break space
           * gives "Your / companion video" instead of an orphaned "video".
           * lg+: one semibold line, ≈466px at 1024px and ≈514px at 52px, inside
           * a 547–652px column.
           */}
          <h1 id="hero-title" className="text-display">
            <span className="block font-semibold text-ink lg:whitespace-nowrap">
              {noOrphan(copy.titleStrong)}
            </span>{" "}
            <span className="mt-1 block font-light text-ink-soft">
              <WithBookTitle text={copy.titleLight} />
            </span>
          </h1>

          <p className="mt-6 max-w-[36rem] text-lead text-ink-soft">
            <WithBookTitle text={copy.lead} />
          </p>

          <div className="mt-10 animate-rise" style={delay(120)}>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button asChild size="lg" signal>
                <a href="#access">
                  {copy.primaryCta}
                  <ArrowDown aria-hidden="true" strokeWidth={1.5} />
                </a>
              </Button>
              <Button asChild variant="link" className="min-h-11">
                <a href="#about">
                  {copy.secondaryCta}
                  <ArrowRight aria-hidden="true" strokeWidth={1.5} />
                </a>
              </Button>
            </div>

            {/* Calm pills; role="list" keeps the list semantics Safari drops with list-style: none. */}
            <ul role="list" className="mt-6 flex flex-wrap gap-2">
              {copy.reassurance.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-1 text-caption whitespace-nowrap text-ink-soft"
                >
                  <Check
                    aria-hidden="true"
                    strokeWidth={2}
                    className="size-3.5 shrink-0 text-teal-strong"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="animate-rise lg:col-span-5"
          style={{ ...delay(200), animationDuration: "1.2s" }}
        >
          <BookMockup size="lg" framed priority className="lg:mr-0" />
        </div>
      </div>
    </section>
  );
}
