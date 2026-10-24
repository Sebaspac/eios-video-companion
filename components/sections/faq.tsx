import { WithBookTitle } from "@/components/brand/book-title";
import { NewTabIndicator, newTabProps } from "@/components/brand/new-tab";
import { Button } from "@/components/ui/button";
import { content } from "@/lib/content";
import { site } from "@/lib/site";

const { faq } = content;

/*
 * Native <details>/<summary>: works without JavaScript, and closed answers
 * stay in the DOM for search engines (the FAQPage JSON-LD reads the same
 * content.faq).
 *
 * Motion, as progressive enhancement: where ::details-content and
 * interpolate-size are supported, the answer opens and closes with a height
 * transition; other browsers open instantly. The plus turns into a minus by
 * rotating its vertical stroke 90° onto the horizontal one while it fades.
 * Both are switched off under prefers-reduced-motion.
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y">
      <div className="page-container grid gap-y-8 lg:grid-cols-12 lg:gap-x-8">
        <h2
          id="faq-title"
          className="text-h2 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-4 lg:self-start"
        >
          <WithBookTitle text={faq.title} />
        </h2>

        <div className="border-b border-line [interpolate-size:allow-keywords] lg:col-span-8">
          {faq.items.map((item) => (
            <details
              key={item.q}
              className="group border-t border-line [&::details-content]:[block-size:0] [&::details-content]:overflow-clip [&::details-content]:[transition:block-size_280ms_var(--ease-out-quart),content-visibility_280ms_allow-discrete] motion-reduce:[&::details-content]:transition-none open:[&::details-content]:[block-size:auto]"
            >
              <summary className="group/summary flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                <span className="text-body leading-6 font-semibold text-balance text-ink decoration-1 underline-offset-[0.3em] group-hover/summary:underline sm:text-[1.125rem]">
                  <WithBookTitle text={item.q} />
                </span>

                {/* Plus → minus in lucide geometry: the vertical stroke turns 90° onto the horizontal one and fades. */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="size-5 shrink-0 text-ink"
                >
                  <path d="M5 12h14" />
                  <path
                    d="M12 5v14"
                    className="origin-center transition-[rotate,opacity] duration-200 ease-out-quart [transform-box:fill-box] group-open:rotate-90 group-open:opacity-0 motion-reduce:transition-none"
                  />
                </svg>
              </summary>

              <div className="pb-6">
                <p className="measure text-ink-soft">
                  <WithBookTitle text={item.a} />
                </p>
                {"link" in item ? (
                  <div className="mt-2">
                    <Button asChild variant="link" className="min-h-11">
                      <a href={site.links[item.link.to]} {...newTabProps}>
                        <WithBookTitle text={item.link.label} />
                        <NewTabIndicator />
                      </a>
                    </Button>
                  </div>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
