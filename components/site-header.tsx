"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/icon";
import { Logo } from "@/components/logo";
import { useLanguage } from "@/lib/i18n";
import { landingCopy } from "@/lib/landing-copy";

export function LanguageToggle({ size = "md" }: { size?: "sm" | "md" }) {
  const { lang, setLang } = useLanguage();
  const copy = landingCopy[lang].language;
  const pad = size === "sm" ? "px-2.5 py-1" : "px-3 py-1";

  return (
    <div
      className="inline-flex shrink-0 items-center rounded-full border border-outline-subtle bg-surface-card p-1"
      role="group"
      aria-label={copy.label}
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`rounded-full ${pad} font-label text-label-md transition-colors duration-state-change ${
          lang === "en"
            ? "bg-primary text-on-primary"
            : "font-body text-body-sm text-on-surface-muted hover:text-on-surface"
        }`}
      >
        {copy.en}
      </button>
      <button
        type="button"
        onClick={() => setLang("ml")}
        aria-pressed={lang === "ml"}
        className={`rounded-full ${pad} font-label text-label-md transition-colors duration-state-change ${
          lang === "ml"
            ? "bg-primary text-on-primary"
            : "font-body text-body-sm text-on-surface-muted hover:text-on-surface"
        }`}
      >
        {copy.ml}
      </button>
    </div>
  );
}

export function SiteHeader() {
  const copy = landingCopy.en;
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  const links = [
    { href: "/", label: copy.nav.home },
    { href: "/services", label: copy.nav.services },
    { href: "/solutions", label: copy.nav.solutions },
    { href: "/about", label: copy.nav.about },
    { href: "/contact", label: copy.nav.contact },
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0);
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-outline-subtle bg-surface/90 backdrop-blur-md">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-transparent" aria-hidden="true">
        <div
          className="h-px bg-gradient-to-r from-primary/0 via-primary to-primary/0 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-gutter-lg px-5 sm:h-20 lg:px-6">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`group relative py-2 font-body text-body-sm transition-colors duration-state-change hover:text-primary ${
                isActive(link.href) ? "text-primary" : "text-on-surface-muted"
              }`}
            >
              {link.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300 ease-out ${
                  isActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
                aria-hidden="true"
              />
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-gutter-sm sm:gap-gutter-md">
          <Link
            href="/contact"
            className="hidden items-center justify-center rounded bg-primary px-5 py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover md:inline-flex"
          >
            {copy.nav.cta}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-outline-subtle text-on-surface transition-colors duration-state-change hover:border-outline lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          className="animate-fade-in border-t border-outline-subtle bg-surface-alt px-5 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-gutter-md">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`font-body text-body-md transition-colors duration-state-change hover:text-primary ${
                  isActive(link.href) ? "text-primary" : "text-on-surface-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded bg-primary px-5 py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
            >
              {copy.nav.cta}
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
