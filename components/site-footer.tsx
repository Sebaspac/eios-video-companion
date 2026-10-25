import { WithBookTitle } from "@/components/brand/book-title";
import { Logo } from "@/components/brand/logo";
import { NewTabIndicator, newTabProps } from "@/components/brand/new-tab";
import { content } from "@/lib/content";
import { site } from "@/lib/site";

const copy = content.footer;

const FOOTER_LINKS = [
  { label: copy.faq, href: "#faq", external: false },
  { label: copy.official, href: site.links.official, external: true },
  { label: copy.imprint, href: site.links.imprint, external: true },
  { label: copy.privacy, href: site.links.privacy, external: true },
  { label: copy.contact, href: site.links.contact, external: true },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-paper pt-10 pb-12 md:pt-12 md:pb-16">
      <div className="page-container">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <Logo className="h-7 w-auto text-ink" />

          <nav aria-label={copy.navLabel} className="w-full sm:w-auto">
            <ul className="grid grid-cols-2 gap-x-4 sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(link.external ? newTabProps : {})}
                    className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] text-ink decoration-teal decoration-2 underline-offset-[0.35em] hover:underline"
                  >
                    {link.label}
                    {link.external && (
                      <NewTabIndicator className="text-ink-muted" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-start justify-between gap-6 border-t border-line pt-8">
          <p className="max-w-xl text-caption text-ink-muted">
            <WithBookTitle text={copy.note} />
          </p>
          <p className="text-caption text-ink-muted sm:text-right">
            <span className="block">
              © {new Date().getFullYear()} {site.company}
            </span>
            <time className="block" dateTime={content.meta.updated}>
              {content.meta.updatedLabel}
            </time>
          </p>
        </div>
      </div>
    </footer>
  );
}
