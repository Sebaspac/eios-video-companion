/**
 * All visible copy of the EioS Video Companion page, in one place.
 *
 * Conversion goal (north star): a reader who scanned the QR code in the book
 * unlocks the companion video and starts it; secondary: continues to the
 * official EioS website. Rationale per block and the approval list for EioS
 * live in docs/COPY-STRATEGIE.md.
 *
 * Voice (brand book): sober, evidence-close, no healing promises, no
 * exclamation marks, direct action language. All copy approved by EioS on
 * 24 Oct 2026; health-related changes need EioS approval again.
 */

import { VIDEO_LANGUAGES } from "@/lib/site";

const languageNames = VIDEO_LANGUAGES.map((language) => language.label);
const languageList = `${languageNames.slice(0, -1).join(", ")} and ${languageNames.at(-1)}`;

export const content = {
  meta: {
    /** Editorial date of the last content change (freshness signal, JSON-LD dateModified). */
    updated: "2026-10-25",
    updatedLabel: "Last updated 25 October 2026",
    title: "„Angst? Und weg!“ – Companion Video | EioS",
    description:
      "For readers of „Angst? Und weg!“ by Michael Barten-Renon: what EioS is, and how to unlock the companion video with the code in your book.",
  },

  nav: {
    about: "What is EioS",
    founder: "Meet Michael",
    watch: "Watch your video",
    visit: "Official website",
    menu: "Menu",
    close: "Close",
    homeLabel: "EioS home",
    mainLabel: "Main",
  },

  hero: {
    titleStrong: "Your companion video",
    titleLight: "to „Angst? Und weg!“",
    lead: "Understand the EioS method from the person who developed it. Michael Barten-Renon guides you step by step, in your language and at your own pace.",
    primaryCta: "Unlock my video",
    secondaryCta: "What is EioS?",
    reassurance: ["Included with your book", "No account needed"],
    coverCaption: "„Angst? Und weg!“ · Michael Barten-Renon",
    coverAlt: "Cover of the book „Angst? Und weg!“ by Michael Barten-Renon",
  },

  about: {
    title: "What is EioS?",
    /** Answer-first definition: quotable on its own (search snippets, AI answers). */
    definition:
      "EioS is a structured method developed by Michael Barten-Renon. It is designed to help people work with emotionally distressing experiences.",
    /** The four words whose initials spell EioS are emphasised in the UI. */
    acronym: {
      before: "The name stands for ",
      words: ["Emotion", "Isolating", "Operative", "Suggestion"],
      after:
        " Therapy (German: Emotion isolierende operative Suggestionstherapie). The method follows a fixed sequence of 14 steps.",
    },
    body: "The self-help book „Angst? Und weg!“ on anxiety, phobias and emotional strain introduces the approach. The companion video shows how the steps are presented and applied, explained by the person who developed\u00a0it.",
    closing: "A structured method. Explained by its developer.",
    schema: {
      label: "The EioS method as a sequence of 14 steps",
      caption: "The EioS sequence",
      data: "14 steps · one fixed order",
      note: "Schematic view. The video explains each step.",
    },
  },

  founder: {
    title: "Who is Michael Barten-Renon?",
    body: "Michael Barten-Renon developed the EioS method and wrote „Angst? Und weg!“ to make it available to everyone. Through his clinical practice and his work training professionals, he has focused on explaining the method in a clear, structured way. In the companion video, he personally guides you through its principles and steps.",
    /**
     * From the EioS brand book („Unsere Geschichte“, „Brand Values“).
     * Approved by EioS (24 Oct 2026).
     */
    milestones: [
      { year: "2009", text: "Develops the EioS method" },
      { year: "2013", text: "Begins training physicians, psychologists and educators" },
      { year: "2017", text: "Publishes „Angst? Und weg!“" },
      { year: "2026", text: "150+ trained practitioners · book published in 15 languages" },
    ],
    link: "Learn more about EioS",
    portraitAlt: "Portrait of Michael Barten-Renon",
    portraitName: "Michael Barten-Renon",
    portraitRole: "Developer of EioS · Author of „Angst? Und weg!“",
  },

  book: {
    title: "One book. A companion video in your language.",
    body: "The video is included with your copy of „Angst? Und weg!“ and accompanies the book. It explains the sequence used for self-guided practice, as well as the method’s discussion of supporting others. Pause, rewatch and come back to it whenever you need to.",
    disclaimer:
      "The video is educational guidance. It does not replace professional assessment or treatment.",
    features: ["Included with your book", "At your own pace"],
    tileLabel: "Go to your video",
  },

  access: {
    sectionLabel: "Access your companion video",
    title: "Unlock your companion video",
    intro: "Three short steps: enter the code from your book, choose your language, press play.",
    steps: ["Enter code", "Choose language", "Watch"],
    code: {
      label: "Book access code",
      placeholder: "XXXX-XXXX-XXXX",
      helper: "Your copy of „Angst? Und weg!“ contains the 12-character code.",
      submit: "Unlock my video",
      pending: "Checking…",
      errors: {
        format: "Please enter all 12 characters, for example ABCD-1234-EFGH.",
        notRecognised:
          "This code didn’t work. Please check it against your book – similar characters such as O and 0 or I and 1 are easy to mix up.",
        notRecognisedHelp: "Still not working?",
        notRecognisedHelpLink: "Contact the EioS team",
        /** Prefix of the help link under every error the reader cannot fix alone. */
        helpPrompt: "Need help?",
        server: "Something went wrong on our side. Please try again in a moment.",
        /** 503: video access is switched off on the server (e.g. no codes configured). */
        unavailable: "Video access is not available right now. Please try again later.",
        expired: "Your saved access has ended. Please enter the code from your book again.",
        tooMany: "Too many attempts. Please wait about 10 minutes, then try again.",
      },
      accepted: "Code accepted",
      acceptedSaved: "Saved in this browser.",
      reset: "Use a different code",
      checking: "Checking access…",
      announceAccepted: "Code accepted. Choose your language.",
    },
    language: {
      label: "Choose your language",
      placeholder: "Select a language",
      lockedHelper: "Available once your video is unlocked.",
      /** Live-region announcement when the browser language was preselected (default effect). */
      preselected: (language: string) =>
        `${language} selected based on your browser. You can change it.`,
    },
    stage: {
      locked: "Unlock with the code from your book",
      chooseLanguage: "Choose your language to start",
      placeholderTitle: (language: string) => `The ${language} video is being prepared.`,
      placeholderNote: "Please check back soon. Your access stays saved in this browser.",
      retry: "Try again",
    },
    returnNote: "Once unlocked, this browser remembers your access, so you can return without the code. On another device, simply enter it again.",
  },

  faq: {
    title: "Questions from readers",
    /**
     * Rendered as an accordion and as FAQPage structured data.
     * `link` adds a link after the answer; `to` is a key of site.links.
     */
    items: [
      {
        q: "How do I watch the companion video for my book?",
        a: "Enter the 12-character access code printed in your book on this page, choose your language and press play. The video is included with your book, so there is no additional purchase.",
      },
      {
        q: "Where do I find my access code?",
        a: "The 12-character code is printed in your copy of „Angst? Und weg!“ and can be typed with or without hyphens.",
      },
      {
        q: "Does the video cost anything?",
        a: "No. The video is included with your book. There is no additional purchase, subscription or account.",
      },
      {
        q: "Which languages can I choose?",
        // Generated from the language menu, so it always matches what readers can pick.
        a: `The language menu offers ${languageList}. Only the video changes; this page stays in English.`,
      },
      {
        q: "Can I watch the video again later?",
        a: "Yes. Once unlocked, your access is saved in this browser (unless you clear its data), so you can pause, rewatch and return whenever you need to. On another device or browser, simply enter the code from your book again.",
      },
      {
        q: "My code doesn’t work. What can I do?",
        a: "Check that all 12 characters are entered and that similar characters are correct, for example O and 0 or I and 1. If it still doesn’t work, contact the EioS team.",
        link: { label: "Contact the EioS team", to: "contact" },
      },
      {
        q: "What does EioS stand for?",
        a: "EioS stands for Emotion Isolating Operative Suggestion Therapy (German: Emotion isolierende operative Suggestionstherapie), a structured method developed by Michael Barten-Renon.",
      },
      {
        q: "Does the video replace professional treatment?",
        a: "No. The video is educational companion material. It does not replace professional medical or psychological assessment or treatment. If you feel unsafe or are in acute distress, contact a doctor or your local emergency number straight away.",
      },
    ],
  },

  explore: {
    title: "Learn more on the official EioS website",
    body: "Read more about the EioS approach and its background, and find further resources.",
    cta: "Visit the official EioS website",
  },

  footer: {
    navLabel: "Footer",
    official: "Official website",
    imprint: "Imprint",
    privacy: "Privacy policy",
    contact: "Contact",
    faq: "FAQ",
    note: "This video is intended as educational companion material. It is not a substitute for professional medical or psychological care.",
  },
} as const;

export type FaqItem = (typeof content.faq.items)[number];
