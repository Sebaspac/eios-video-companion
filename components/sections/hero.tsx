import { ArrowDown, ArrowRight, Check } from "lucide-react";

import { BookMockup } from "@/components/brand/book-mockup";
import { WithBookTitle } from "@/components/brand/book-title";
import { Button } from "@/components/ui/button";
import { content } from "@/lib/content";

const copy = content.hero;

// Headline and intro are not animated: they are the LCP candidates.
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

// Binds the last two words with a no-break space (U+00A0) to avoid a one-word last line.
const noOrphan = (text: string) => text.replace(/ (?=\S+$)/, "\u00a0");

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="page-container pt-[clamp(2.5rem,6vw,6rem)] pb-[var(--section-y)]"
    >
      <div className="grid items-center gap-y-16 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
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

            {/* role="list" restores the list semantics Safari drops with list-style: none. */}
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
