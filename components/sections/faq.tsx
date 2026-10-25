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
 * Layout: phones stack heading and list; desktop keeps the heading sticky in
 * columns 1–4 while the list runs in 6–12.
 *
 * Motion, as progressive enhancement: where ::details-content and
 * interpolate-size are supported, the answer opens and closes with a height
 * transition; other browsers open instantly. The plus sits in a soft teal
 * circle; hovering the row tints the circle, opening it turns the plus 45°
 * into an × on a teal circle. Movement is switched off under
 * prefers-reduced-motion.
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y">
      <div className="page-container grid gap-y-8 lg:grid-cols-12 lg:gap-x-8">
        <h2
          id="faq-title"
          className="text-h2 lg:sticky lg:top-28 lg:col-span-4 lg:col-start-1 lg:self-start"
        >
          <WithBookTitle text={faq.title} />
        </h2>

        <div className="border-b border-line [interpolate-size:allow-keywords] lg:col-span-7 lg:col-start-6">
          {faq.items.map((item) => (
            <details
              key={item.q}
              className="group border-t border-line [&::details-content]:[block-size:0] [&::details-content]:overflow-clip [&::details-content]:[transition:block-size_280ms_var(--ease-out-quart),content-visibility_280ms_allow-discrete] motion-reduce:[&::details-content]:transition-none open:[&::details-content]:[block-size:auto]"
            >
              <summary className="group/summary -mx-3 flex min-h-16 rounded-md px-3 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                <span className="font-sans text-body leading-6 font-semibold text-balance text-ink sm:text-[1.125rem]">
                  <WithBookTitle text={item.q} />
                </span>

                {/* Plus in a 32px circle: hover tints it; open turns the plus 45° into an ×. */}
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-teal-soft text-teal-strong transition-colors duration-200 ease-out-quart group-not-open:group-hover/summary:bg-teal-tint group-open:bg-teal group-open:text-teal-deep"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="size-4 transition-[rotate] duration-200 ease-out-quart group-open:rotate-45 motion-reduce:transition-none"
                  >
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                </span>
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
