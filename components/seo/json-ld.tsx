import { content } from "@/lib/content";
import { site, siteUrl } from "@/lib/site";

/**
 * Structured data for search engines and AI answer engines, as one @graph.
 * Everything here mirrors visible page content; nothing is claimed that the
 * page does not say. Add a VideoObject once the video files exist.
 */
function buildGraph() {
  const ids = {
    org: `${siteUrl}/#organization`,
    website: `${siteUrl}/#website`,
    webpage: `${siteUrl}/#webpage`,
    person: `${siteUrl}/#michael-barten-renon`,
    book: `${siteUrl}/#book`,
    method: `${siteUrl}/#eios`,
    faq: `${siteUrl}/#faq`,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ids.org,
        name: site.company,
        alternateName: "EioS",
        url: site.links.official,
        // Official profiles found by research (24 Oct 2026); confirm with EioS.
        sameAs: [
          "https://www.youtube.com/@eios-therapy",
          "https://www.instagram.com/eios.therapy",
          "https://www.tiktok.com/@eiostherapy",
        ],
        logo: { "@type": "ImageObject", url: `${siteUrl}/apple-icon.png`, width: 180, height: 180 },
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: `${siteUrl}/`,
        name: site.name,
        inLanguage: "en",
        publisher: { "@id": ids.org },
      },
      {
        "@type": "WebPage",
        "@id": ids.webpage,
        url: `${siteUrl}/`,
        name: content.meta.title,
        description: content.meta.description,
        inLanguage: "en",
        isPartOf: { "@id": ids.website },
        publisher: { "@id": ids.org },
        dateModified: content.meta.updated,
        about: [{ "@id": ids.book }, { "@id": ids.method }],
        mentions: { "@id": ids.person },
        primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}/opengraph-image.png` },
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: site.author,
        alternateName: "Michael Barten",
        jobTitle: "Developer of the EioS method",
        description: content.founder.portraitRole,
        knowsAbout: { "@id": ids.method },
        worksFor: { "@id": ids.org },
      },
      {
        "@type": "Book",
        "@id": ids.book,
        name: site.bookTitle,
        author: { "@id": ids.person },
        alternateName: "EioS – Angst? Und weg!",
        inLanguage: "de",
        image: `${siteUrl}/brand/cover-angst-und-weg.webp`,
        about: { "@id": ids.method },
        // Current editions (BoD); confirm ISBNs with EioS.
        workExample: [
          { "@type": "Book", bookFormat: "https://schema.org/Paperback", isbn: "9783758329777", inLanguage: "de" },
          { "@type": "Book", bookFormat: "https://schema.org/EBook", isbn: "9783759716231", inLanguage: "de" },
        ],
        workTranslation: {
          "@type": "Book",
          name: "Anxiety? Away with it!",
          inLanguage: "en",
          isbn: "9783759761040",
          author: { "@id": ids.person },
        },
      },
      {
        "@type": "DefinedTerm",
        "@id": ids.method,
        name: "EioS",
        alternateName: [
          "Emotion Isolating Operative Suggestion Therapy",
          "Emotion isolierende operative Suggestionstherapie",
        ],
        description: content.about.definition,
        url: site.links.method,
      },
      {
        "@type": "FAQPage",
        "@id": ids.faq,
        isPartOf: { "@id": ids.webpage },
        mainEntity: content.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function JsonLd() {
  // Escape "<" so the JSON can never close the script element early.
  const json = JSON.stringify(buildGraph()).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
