import { WithBookTitle } from "@/components/brand/book-title";
import { NewTabIndicator, newTabProps } from "@/components/brand/new-tab";
import { Button } from "@/components/ui/button";
import { content } from "@/lib/content";
import { site } from "@/lib/site";

const copy = content.explore;

/*
 * Quiet closing panel on teal-soft: heading and sentence on the left, the
 * button on the right, centred vertically (lg+); stacked below, with a
 * full-width button on phones. No logo here: the footer's follows. No bottom
 * padding: the footer's top padding sets the gap below the panel.
 */
export function ExploreFurther() {
  return (
    <section
      id="explore"
      aria-labelledby="explore-title"
      className="pt-[calc(var(--section-y)*0.6)]"
    >
      <div className="page-container">
        <div className="flex flex-col items-start gap-8 rounded-xl bg-teal-soft p-8 md:p-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="min-w-0">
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
            className="w-full text-center max-sm:h-auto max-sm:min-h-11 max-sm:py-3 max-sm:whitespace-normal sm:w-auto"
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
