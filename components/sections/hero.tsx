import { ArrowDown, ArrowRight } from "lucide-react";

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
const noOrphan = (text: string) => text.replace(/ (?=\S+$)/, " ");

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="page-container pt-[clamp(2.5rem,6vw,6rem)] pb-[var(--section-y)]"
    >
      <div className="grid items-center gap-y-16 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-7">
          {/*
           * Two weights, echoing the cover's bold „ANGST?“ over light „UND WEG!“.
           * If the bold line has to wrap on a narrow phone, the no-break space
           * gives "Your / companion video" instead of an orphaned "video".
           * lg+: one bold line (at 1024–1065px it may run ≤11px into the 48px gap).
           */}
          <h1 id="hero-title" className="text-display">
            <span className="block font-bold text-ink lg:whitespace-nowrap">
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

            {/* Each separator is glued to the end of its item, so a wrapped line never starts with "·". */}
            <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-1 text-caption text-ink-muted">
              {copy.reassurance.map((item, index) => (
                <li key={item} className="whitespace-nowrap">
                  {item}
                  {index < copy.reassurance.length - 1 && (
                    <span aria-hidden="true" className="ml-2">
                      ·
                    </span>
                  )}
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
