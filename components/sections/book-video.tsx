import { BookOpen, Clock, Play } from "lucide-react";

import { BookMockup } from "@/components/brand/book-mockup";
import { WithBookTitle } from "@/components/brand/book-title";
import { Logo } from "@/components/brand/Logo";
import { content } from "@/lib/content";

const { book } = content;

/** One icon per entry in content.book.features, in the same order. */
const FEATURE_ICONS = [BookOpen, Clock] as const;

/*
 * Mobile: heading → visual → copy, so the repeated cover arrives with its
 * context (same rhythm as the founder section). Desktop: visual centred in
 * columns 1–6, copy in 7–12. The copy sits in the middle rows of a
 * 1fr/auto/1fr stack, which centres it against the visual whichever side is
 * taller.
 */
export function BookVideo() {
  return (
    <section id="book" aria-labelledby="book-title" className="section-y">
      <div className="page-container grid lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_auto_1fr] lg:gap-x-8">
        <h2
          id="book-title"
          className="text-h2 lg:col-span-6 lg:col-start-7 lg:row-start-2"
        >
          <WithBookTitle text={book.title} />
        </h2>

        <div className="mt-10 lg:col-span-6 lg:col-start-1 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:self-center">
          {/*
           * The sm book is a fixed 180×286px; on the real cover the author line
           * ends at 92.4% of the height (~264px). The tile crosses the book's
           * lower edge across ~92–100px of its width but only ~11–13px of its
           * height, inside the blank bottom margin, so every line of the cover
           * stays visible. The wrapper's padding reserves the overhang: 268px
           * wide on phones, so nothing overflows at 360px. Centred at every size.
           */}
          <div className="relative mx-auto w-fit pr-22 pb-22 sm:pr-30 sm:pb-28 lg:pr-35 lg:pb-31">
            <BookMockup size="sm" />

            <a
              href="#access"
              aria-label={book.tileLabel}
              className="group absolute right-0 bottom-0 aspect-video w-[180px] bg-ink text-paper shadow-[0_22px_44px_-24px_rgba(10,10,10,0.45)] sm:w-[220px] lg:w-[240px]"
            >
              <Logo decorative className="absolute top-3 left-3 h-4 w-auto" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-12 items-center justify-center border border-paper transition-colors duration-200 ease-out-quart group-hover:bg-paper group-hover:text-ink group-focus-visible:bg-paper group-focus-visible:text-ink lg:size-14">
                  <Play aria-hidden="true" strokeWidth={1.5} className="size-5" />
                </span>
              </span>
            </a>
          </div>
        </div>

        <div className="mt-10 lg:col-span-6 lg:col-start-7 lg:row-start-3 lg:mt-6">
          <p className="measure text-ink-soft">
            <WithBookTitle text={book.body} />
          </p>
          <p className="measure mt-4 text-caption text-ink-muted">
            <WithBookTitle text={book.disclaimer} />
          </p>
        </div>

        <ul
          role="list"
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:row-start-4"
        >
          {book.features.map((label, index) => {
            const Icon = FEATURE_ICONS[index] ?? BookOpen;
            return (
              <li
                key={label}
                className="flex items-start gap-3 border-t border-ink pt-4"
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="mt-0.5 size-5 shrink-0 text-ink"
                />
                <span className="font-sans font-semibold text-ink">
                  <WithBookTitle text={label} />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
