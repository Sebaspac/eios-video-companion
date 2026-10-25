import { RichText } from "@/components/brand/book-title";
import { AccessFlow } from "@/components/video-access/access-flow";
import { ACCESS_HINT_COOKIE } from "@/lib/access-cookie";
import { content } from "@/lib/content";

/*
 * Runs while the HTML is parsed, before first paint: if the layout-only hint
 * cookie says this browser was unlocked, mark the card so the flow shows its
 * compact "checking" geometry instead of the taller code form. The page stays
 * static; access itself is still confirmed by GET /api/access.
 */
const ACCESS_HINT_SCRIPT = `try{if(/(?:^|;\\s*)${ACCESS_HINT_COOKIE}=1(?:;|$)/.test(document.cookie)){document.currentScript.parentElement.setAttribute("data-access-hint","unlocked")}}catch(e){}`;

/**
 * Video access: the page's destination and its largest content block.
 * Server shell (section, heading, intro); the code → language → player flow
 * is the client island inside.
 *
 * The panel is a calm teal-soft surface. On phones it is a full-bleed band
 * (square corners) with the page gutter as its inner padding, so its content
 * lines up with every other section and the stage keeps the full column
 * width; from `sm` it sits inside the container with 32px corners.
 */
export function VideoAccess() {
  return (
    <section id="access" aria-labelledby="access-heading" className="section-y">
      <div className="page-container">
        {/* data-access-hint is added by the inline script before hydration. */}
        <div
          suppressHydrationWarning
          className="group/access rounded-xl bg-teal-soft py-10 max-sm:-mx-(--gutter) max-sm:rounded-none max-sm:px-(--gutter) sm:rounded-2xl sm:p-10 lg:p-16"
        >
          <script dangerouslySetInnerHTML={{ __html: ACCESS_HINT_SCRIPT }} />
          <AccessFlow
            header={
              <>
                <h2 id="access-heading" className="text-h2">
                  <RichText text={content.access.title} />
                </h2>
                <p className="measure mt-4 text-lead text-ink-soft">
                  <RichText text={content.access.intro} />
                </p>
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}
