import { RichText } from "@/components/brand/book-title";
import { AccessFlow } from "@/components/video-access/access-flow";
import { ACCESS_HINT_COOKIE } from "@/lib/access-cookie";
import { content } from "@/lib/content";

// Runs before hydration so returning visitors get the compact layout without a jump.
const ACCESS_HINT_SCRIPT = `try{if(/(?:^|;\\s*)${ACCESS_HINT_COOKIE}=1(?:;|$)/.test(document.cookie)){document.currentScript.parentElement.setAttribute("data-access-hint","unlocked")}}catch(e){}`;

export function VideoAccess() {
  return (
    <section id="access" aria-labelledby="access-heading" className="section-y">
      <div className="page-container">
        {/* The inline script may set data-access-hint before React hydrates. */}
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
