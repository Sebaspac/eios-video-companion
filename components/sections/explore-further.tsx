import { WithBookTitle } from "@/components/brand/book-title";
import { Logo } from "@/components/brand/Logo";
import { NewTabIndicator, newTabProps } from "@/components/brand/new-tab";
import { Button } from "@/components/ui/button";
import { content } from "@/lib/content";
import { site } from "@/lib/site";

const copy = content.explore;

/*
 * Quiet closing band: two ink rules, content on the page grid.
 * The logo carries the only red here. The band sits directly above the
 * footer, so its bottom rule is the footer's divider (no bottom padding).
 */
export function ExploreFurther() {
  return (
    <section
      id="explore"
      aria-labelledby="explore-title"
      className="pt-[calc(var(--section-y)*0.6)]"
    >
      <div className="page-container">
        <div className="grid gap-8 border-y border-ink py-10 md:grid-cols-[auto_1fr] md:gap-x-10 md:py-12 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <div>
            <Logo decorative className="h-10 w-auto text-ink" />
          </div>

          <div>
            <h2 id="explore-title" className="text-h3">
              <WithBookTitle text={copy.title} />
            </h2>
            <p className="measure mt-2 text-ink-soft">
              <WithBookTitle text={copy.body} />
            </p>
          </div>

          {/* Full width and allowed to wrap on phones, so 320px never scrolls sideways */}
          <Button
            asChild
            className="w-full text-center max-sm:h-auto max-sm:min-h-11 max-sm:py-3 max-sm:whitespace-normal md:col-start-2 md:w-auto md:justify-self-start lg:col-start-auto"
          >
            <a href={site.links.official} {...newTabProps}>
              {copy.cta}
              <NewTabIndicator />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
