import { Fragment, type ReactNode } from "react";

import { site } from "@/lib/site";

const QUOTED_TITLE = `„${site.bookTitle}“`;
const AUTHOR = site.author;
const TOKENS = new RegExp(`(${escape(QUOTED_TITLE)}|${escape(AUTHOR)})`);

function escape(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Renders running copy from lib/content.ts with two typographic rules:
 * - the German book title („Angst? Und weg!“) is marked lang="de", so screen
 *   readers pronounce it in German and search engines read it correctly;
 * - the author's surname never breaks at its hyphen („Barten-/Renon“).
 */
export function WithBookTitle({ text }: { text: string }) {
  const parts = text.split(TOKENS);
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, index): ReactNode => {
        if (part === QUOTED_TITLE) return <span key={index} lang="de">{part}</span>;
        if (part === AUTHOR) {
          // Keep only the hyphenated surname together; the name may still wrap
          // between first name and surname on very narrow screens.
          const split = part.lastIndexOf(" ");
          return (
            <Fragment key={index}>
              {part.slice(0, split + 1)}
              <span className="whitespace-nowrap">{part.slice(split + 1)}</span>
            </Fragment>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

/** Alias for any running text that may contain the book title or the author's name. */
export const RichText = WithBookTitle;
