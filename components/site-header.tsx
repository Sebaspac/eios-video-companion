"use client";

// Based on "Header 1" by efferd (MIT), via 21st.dev.
import * as React from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { ArrowDown } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { NewTabIndicator, newTabProps } from "@/components/brand/new-tab";
import { Button } from "@/components/ui/button";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import { useScroll } from "@/hooks/use-scroll";
import { content } from "@/lib/content";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const copy = content.nav;

const NAV_LINKS = [
  { label: copy.about, href: "#about" },
  { label: copy.founder, href: "#founder" },
  { label: copy.watch, href: "#access" },
] as const;

type NavHref = (typeof NAV_LINKS)[number]["href"];

// The mobile menu shows "watch" as its main button, so it isn't repeated as a row.
const MENU_ROWS = NAV_LINKS.filter((link) => link.href !== "#access");

const PANEL_ID = "mobile-menu";
const MD_QUERY = "(min-width: 48rem)";

export function SiteHeader() {
  const [open, setOpen] = React.useState(false);
  const scrolled = useScroll(8);
  const activeHref = useActiveSection();
  const headerRef = React.useRef<HTMLElement>(null);
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLElement>(null);
  const inertRef = React.useRef<HTMLElement[]>([]);

  // Synchronous, so the page is scrollable and no longer inert before the browser follows an anchor.
  const release = React.useCallback(() => {
    document.body.style.overflow = "";
    inertRef.current.forEach((el) => {
      el.inert = false;
    });
    inertRef.current = [];
  }, []);

  const close = React.useCallback(
    (restoreFocus: boolean) => {
      release();
      setOpen(false);
      if (restoreFocus) toggleRef.current?.focus();
    },
    [release],
  );

  // While open, everything outside the header and panel is inert so focus can't leave the menu.
  // Walks up from the header so extra layout wrappers are covered too.
  React.useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    document.body.style.overflow = "hidden";

    let node: HTMLElement | null = headerRef.current;
    while (node && node !== document.body) {
      const parent: HTMLElement | null = node.parentElement;
      if (!parent) break;
      for (const sibling of Array.from(parent.children)) {
        if (
          sibling === node ||
          sibling === panel ||
          !(sibling instanceof HTMLElement) ||
          sibling.inert
        ) {
          continue;
        }
        sibling.inert = true;
        inertRef.current.push(sibling);
      }
      node = parent;
    }

    panel?.querySelector<HTMLElement>("a[href]")?.focus();
    return release;
  }, [open, release]);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      close(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  // The panel is md:hidden; close it on resize so the page isn't left inert and scroll-locked.
  React.useEffect(() => {
    if (!open) return;
    const query = window.matchMedia(MD_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) close(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open, close]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 h-[var(--header-h)] bg-paper transition-shadow duration-300 ease-out-quart",
        (scrolled || open) && "shadow-soft",
      )}
    >
      <div className="page-container flex h-full items-center justify-between gap-8">
        <Link
          href="/"
          aria-label={copy.homeLabel}
          className="inline-flex shrink-0 py-2"
          onClick={() => open && close(false)}
        >
          <Logo decorative className="h-9 w-auto text-ink md:h-10" />
        </Link>

        <nav aria-label={content.nav.mainLabel} className="hidden md:block">
          <ul className="flex items-center gap-x-8 lg:gap-x-10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={activeHref === link.href ? "true" : undefined}
                  className="inline-flex h-11 items-center text-[0.9375rem] font-medium whitespace-nowrap text-ink decoration-teal decoration-2 underline-offset-[0.4em] hover:underline aria-[current=true]:underline aria-[current=true]:decoration-teal-strong"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="ml-2">
              <Button asChild variant="outline" size="sm">
                <a href={site.links.official} {...newTabProps}>
                  {copy.visit}
                  <NewTabIndicator />
                </a>
              </Button>
            </li>
          </ul>
        </nav>

        <Button
          ref={toggleRef}
          type="button"
          variant="ghost"
          size="sm"
          className="-mr-3 gap-2 px-3 md:hidden"
          aria-expanded={open}
          aria-controls={PANEL_ID}
          onClick={() => (open ? close(false) : setOpen(true))}
        >
          {open ? copy.close : copy.menu}
          <MenuToggleIcon
            open={open}
            duration={300}
            strokeWidth={1.75}
            aria-hidden="true"
            className="size-5"
          />
        </Button>
      </div>

      <MobileMenu open={open} panelRef={panelRef}>
        <ul className="divide-y divide-line border-b border-line">
          {MENU_ROWS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={activeHref === link.href ? "true" : undefined}
                onClick={() => close(false)}
                className="flex h-16 items-center font-display text-h2 leading-none font-semibold text-ink decoration-teal-strong decoration-2 underline-offset-[0.2em] aria-[current=true]:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-4">
          <Button asChild size="lg" signal className="w-full">
            <a href="#access" onClick={() => close(false)}>
              {copy.watch}
              <ArrowDown aria-hidden="true" strokeWidth={1.5} />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full">
            <a
              href={site.links.official}
              {...newTabProps}
              onClick={() => close(true)}
            >
              {copy.visit}
              <NewTabIndicator />
            </a>
          </Button>
        </div>
      </MobileMenu>
    </header>
  );
}

function MobileMenu({
  open,
  panelRef,
  children,
}: {
  open: boolean;
  panelRef: React.Ref<HTMLElement>;
  children: React.ReactNode;
}) {
  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <nav
      ref={panelRef}
      id={PANEL_ID}
      aria-label={copy.menu}
      className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 animate-in overflow-y-auto overscroll-contain bg-paper duration-200 ease-out fade-in slide-in-from-top-2 md:hidden"
    >
      <div className="page-container pt-4 pb-12">{children}</div>
    </nav>,
    document.body,
  );
}

// A section counts as active while it crosses a thin band just above mid-viewport.
function useActiveSection(): NavHref | null {
  const [active, setActive] = React.useState<NavHref | null>(null);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const targets = NAV_LINKS.map(({ href }) =>
      document.querySelector<HTMLElement>(href),
    ).filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) visible.add(href);
          else visible.delete(href);
        }
        setActive(
          NAV_LINKS.find(({ href }) => visible.has(href))?.href ?? null,
        );
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return active;
}
