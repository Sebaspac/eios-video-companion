import { Fragment, type ReactNode } from "react";

import { site } from "@/lib/site";

const QUOTED_TITLE = `„${site.bookTitle}“`;
const AUTHOR = site.author;
const TOKENS = new RegExp(`(${escape(QUOTED_TITLE)}|${escape(AUTHOR)})`);

function escape(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Marks the German title with lang="de" and keeps the surname from breaking at its hyphen. */
export function WithBookTitle({ text }: { text: string }) {
  const parts = text.split(TOKENS);
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, index): ReactNode => {
        if (part === QUOTED_TITLE)
          return (
            <span key={index} lang="de">
              {part}
            </span>
          );
        if (part === AUTHOR) {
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

export const RichText = WithBookTitle;
