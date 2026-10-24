import Image from "next/image";

import { WithBookTitle } from "@/components/brand/book-title";
import { NewTabIndicator, newTabProps } from "@/components/brand/new-tab";
import { Button } from "@/components/ui/button";
import { content } from "@/lib/content";
import { site } from "@/lib/site";

const { founder } = content;

/** Four-digit years get a machine-readable <time>; words such as "Today" don't. */
const isYear = (value: string) => /^\d{4}$/.test(value);

/*
 * One DOM order serves both layouts. Mobile (briefing): heading → portrait →
 * body → milestones → link. Desktop 55/45: text in columns 1–6, portrait in
 * 8–12 spanning all text rows; the last row is 1fr so any extra portrait
 * height collects below the link and the text column stays grouped.
 */
export function Founder() {
  return (
    <section id="founder" aria-labelledby="founder-title" className="section-y">
      <div className="page-container grid lg:grid-cols-12 lg:grid-rows-[auto_auto_auto_1fr] lg:gap-x-8">
        <h2
          id="founder-title"
          className="text-h2 lg:col-span-6 lg:col-start-1 lg:row-start-1"
        >
          <WithBookTitle text={founder.title} />
        </h2>

        <figure className="mt-10 w-full max-w-[440px] lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:ml-auto lg:self-start">
          <div className="relative aspect-[344/397] overflow-hidden bg-surface-muted">
            <Image
              src="/brand/portrait-michael-barten-renon.webp"
              alt={founder.portraitAlt}
              fill
              sizes="(min-width: 480px) 440px, calc(100vw - 2.5rem)"
              className="object-cover grayscale"
            />
            {site.isPreview ? (
              // The brand-book portrait is a selection reference only.
              <span className="absolute right-3 bottom-3 left-3 w-fit border border-ink bg-paper px-2.5 py-1 text-caption leading-snug font-medium text-balance text-ink">
                <WithBookTitle text={founder.previewTag} />
              </span>
            ) : null}
          </div>
          <figcaption className="mt-4 border-t border-ink pt-3">
            <span className="block font-medium text-ink">
              <WithBookTitle text={founder.portraitName} />
            </span>
            <span className="block text-caption text-ink-muted">
              <WithBookTitle text={founder.portraitRole} />
            </span>
          </figcaption>
        </figure>

        <p className="measure mt-10 text-ink-soft lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:mt-6">
          <WithBookTitle text={founder.body} />
        </p>

        <ol
          role="list"
          className="mt-10 border-b border-line lg:col-span-6 lg:col-start-1 lg:row-start-3"
        >
          {founder.milestones.map((milestone) => (
            <li
              key={milestone.year}
              className="grid grid-cols-[4.5rem_1fr] items-baseline gap-x-2 border-t border-line py-4"
            >
              {isYear(milestone.year) ? (
                <time
                  dateTime={milestone.year}
                  className="font-mono text-data text-ink"
                >
                  {milestone.year}
                </time>
              ) : (
                <span className="font-mono text-data text-ink">
                  {milestone.year}
                </span>
              )}
              <span className="text-ink-soft">
                <WithBookTitle text={milestone.text} />
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-8 lg:col-span-6 lg:col-start-1 lg:row-start-4">
          <Button asChild variant="link" className="min-h-11">
            <a href={site.links.official} {...newTabProps}>
              <WithBookTitle text={founder.link} />
              <NewTabIndicator />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
