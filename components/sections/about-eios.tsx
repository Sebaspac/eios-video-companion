import { Fragment } from "react";

import { WithBookTitle } from "@/components/brand/book-title";
import { StepSchema } from "@/components/sections/step-schema";
import { content } from "@/lib/content";

const { about } = content;

/**
 * A word whose first letter is one of the initials that spell EioS.
 * `::first-letter` keeps the word a single text node, so screen readers,
 * copy and browser translation still get the whole word.
 */
function Initialled({ children }: { children: string }) {
  return (
    <span className="inline-block first-letter:font-semibold first-letter:text-ink">
      {children}
    </span>
  );
}

/** Marks the German name in "(German: …)" with lang="de" for correct pronunciation. */
function WithGermanName({ text }: { text: string }) {
  const match = /^(.*\(German: )([^)]+)(\).*)$/s.exec(text);
  if (!match) return <WithBookTitle text={text} />;
  const [, head, german, tail] = match;
  return (
    <>
      <WithBookTitle text={head} />
      <span lang="de">{german}</span>
      <WithBookTitle text={tail} />
    </>
  );
}

export function AboutEios() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      {/*
       * One DOM order for both layouts (heading → text → schema), placed by
       * the grid only. Desktop shares the page's two-column track: schema
       * panel left (columns 1–5), heading and text right (7–12); the panel
       * spans both text rows and is centred against the whole text block.
       */}
      <div className="page-container grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-8">
        <h2 id="about-title" className="text-h2 lg:col-span-6 lg:col-start-7 lg:row-start-1">
          <WithBookTitle text={about.title} />
        </h2>

        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-2">
          {/* Answer first: this sentence must stand on its own (snippets, AI answers). */}
          <p className="measure mt-6 text-lead text-ink-soft">
            <WithBookTitle text={about.definition} />
          </p>

          <p className="measure mt-5 text-ink-soft">
            <WithBookTitle text={about.acronym.before} />
            {about.acronym.words.map((word, index) => (
              <Fragment key={word}>
                {index > 0 ? " " : null}
                <Initialled>{word}</Initialled>
              </Fragment>
            ))}
            <WithGermanName text={about.acronym.after} />
          </p>

          {/* Greedy wrap: `pretty` shortened only the last lines here and left line 1 jutting out. */}
          <p className="measure mt-5 text-wrap text-ink-soft">
            <WithBookTitle text={about.body} />
          </p>

          {/* Each sentence stays whole; a narrow screen breaks between them, never inside one. */}
          <p className="mt-10 font-display text-h3 font-semibold text-ink">
            {about.closing.split(/(?<=\.)\s+/).map((sentence, index) => (
              <Fragment key={sentence}>
                {index > 0 ? " " : null}
                <span className="inline-block">
                  <WithBookTitle text={sentence} />
                </span>
              </Fragment>
            ))}
          </p>
        </div>

        <div className="mt-12 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center">
          <StepSchema {...about.schema} />
        </div>
      </div>
    </section>
  );
}
