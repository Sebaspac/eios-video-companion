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

        <div className="mt-10 lg:col-span-5 lg:col-start-1 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:self-center">
          {/*
           * Cluster, sized to carry the same weight as the copy:
           * phones: book 180×286 + tile 220×124 → 280×398 (fits 320px screens);
           * sm+: book 220×350 + tile 280×158 → 420×494.
           * On the real cover the author line ends at 92.4% of the height, so
           * the bottom ~7.6% (22px / 27px) is blank. The tile crosses the
           * book's lower edge by only ~12px / ~14px, inside that blank margin,
           * so every line of the cover stays visible. The wrapper's right and
           * bottom padding reserve the tile's overhang. Centred on phones and
           * tablets; from lg it starts at the track edge like every other visual.
           */}
          <div className="relative mx-auto w-fit pr-25 pb-28 sm:pr-50 sm:pb-36 lg:mx-0">
            <BookMockup size="sm" className="w-[180px] sm:w-[220px]" />

            {/* Focus ring drawn inside the dark tile, where app-teal reads clearly. */}
            <a
              href="#access"
              aria-label={book.tileLabel}
              className="group absolute right-0 bottom-0 z-10 aspect-video w-[220px] rounded-xl bg-teal-deep text-paper shadow-lift focus-visible:outline-teal focus-visible:-outline-offset-4 sm:w-[280px]"
            >
              <Logo
                decorative
                className="absolute top-3 left-3 h-4 w-auto sm:top-4 sm:left-4 sm:h-5"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-14 items-center justify-center rounded-full bg-teal text-teal-deep transition-[background-color,scale] duration-200 ease-out-quart group-hover:bg-paper group-focus-visible:bg-paper motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04]">
                  <Play
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="ml-0.5 size-6 fill-current"
                  />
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
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1 xl:grid-cols-2 lg:col-start-7 lg:row-start-4"
        >
          {book.features.map((label, index) => {
            const Icon = FEATURE_ICONS[index] ?? BookOpen;
            return (
              <li
                key={label}
                className="flex items-start gap-3 border-t border-line pt-4"
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="mt-0.5 size-5 shrink-0 text-teal-strong"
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
