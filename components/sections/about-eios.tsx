import { Fragment } from "react";

import { WithBookTitle } from "@/components/brand/book-title";
import { StepSchema } from "@/components/sections/step-schema";
import { content } from "@/lib/content";

const { about } = content;

// ::first-letter keeps each word one text node for screen readers, copy and translation.
function Initialled({ children }: { children: string }) {
  return (
    <span className="inline-block first-letter:font-semibold first-letter:text-ink">
      {children}
    </span>
  );
}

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
      <div className="page-container grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-8">
        <h2
          id="about-title"
          className="text-h2 lg:col-span-6 lg:col-start-7 lg:row-start-1"
        >
          <WithBookTitle text={about.title} />
        </h2>

        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-2">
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

          {/* Plain wrap: `pretty` left the first line of this paragraph jutting out. */}
          <p className="measure mt-5 text-wrap text-ink-soft">
            <WithBookTitle text={about.body} />
          </p>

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
