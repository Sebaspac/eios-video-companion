import { content } from "@/lib/content";
import { VIDEO_LANGUAGES, site, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text summary for AI assistants (llmstxt.org format),
 * generated from the same copy as the page so the two never drift apart.
 */
export function GET() {
  const faq = content.faq.items
    .map((item) => `### ${item.q}\n${item.a}`)
    .join("\n\n");

  const body = `# ${site.name}

> ${content.meta.description}

${content.about.definition} ${content.about.acronym.before}${content.about.acronym.words.join(" ")}${content.about.acronym.after}

## Key facts

- Method: EioS (Emotion Isolating Operative Suggestion Therapy; German: Emotion isolierende operative Suggestionstherapie), a fixed sequence of 14 steps.
- Developer: ${site.author}, ${content.founder.portraitRole.replace(/„|“/g, '"')}.
- Book: „${site.bookTitle}“ (German, self-help book on anxiety, phobias and emotional strain); English edition: "Anxiety? Away with it!".
- Companion video: included with the book, unlocked with the 12-character access code printed in the book.
- Video languages: ${VIDEO_LANGUAGES.map((l) => l.label).join(", ")}.
- ${content.book.disclaimer}
- Last updated: ${content.meta.updated}

## Pages

- [Companion video page](${siteUrl}/): what EioS is, who Michael Barten-Renon is, video access and FAQ.
- [Official EioS website](${site.links.official}): sessions, locations, costs and background.
- [What is EioS? (official, German)](${site.links.method})
- [Contact](${site.links.contact})

## FAQ

${faq}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
