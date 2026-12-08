"use client";

import Link from "next/link";
import { Icon, type IconName } from "@/components/icon";
import { Logo } from "@/components/logo";
import { useLanguage } from "@/lib/i18n";
import { landingCopy } from "@/lib/landing-copy";

const socialLinks: { label: string; href: string; icon: IconName }[] = [
  { label: "Instagram", href: "https://www.instagram.com/archevix.in", icon: "instagram" },
  { label: "WhatsApp", href: "https://wa.me/919496240561", icon: "chat" },
  { label: "Email", href: "mailto:business.archevix@gmail.com", icon: "mail" },
];

export function SiteFooter() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];
  const footer = copy.footer;
  const contact = copy.contact;

  const companyLinks = [
    { href: "/", label: copy.nav.home },
    { href: "/solutions", label: copy.nav.solutions },
    { href: "/about", label: copy.nav.about },
    { href: "/contact", label: copy.nav.contact },
  ];

  return (
    <footer className="relative isolate overflow-hidden border-t border-outline-subtle bg-surface-alt">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_0%,rgba(213,174,114,0.14),transparent_58%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1200px] px-5 py-14 lg:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Logo />
            <span className="font-label text-label-sm uppercase tracking-[2.4px] text-primary">
              {footer.tagline}
            </span>
            <p className="max-w-sm text-pretty font-body text-body-sm text-on-surface-muted">
              {footer.description}
            </p>
            <div className="mt-1 flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-outline-subtle text-on-surface-muted transition-colors duration-state-change hover:border-outline hover:text-primary"
                >
                  <Icon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label={footer.servicesTitle}>
            <h2 className="font-label text-label-sm uppercase text-on-surface">{footer.servicesTitle}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footer.serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-body text-body-sm text-on-surface-muted transition-colors duration-state-change hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label={footer.companyTitle}>
            <h2 className="font-label text-label-sm uppercase text-on-surface">{footer.companyTitle}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-body-sm text-on-surface-muted transition-colors duration-state-change hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="font-label text-label-sm uppercase text-on-surface">{footer.contactTitle}</h2>
            <ul className="mt-4 flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="font-body text-body-sm text-on-surface-muted">{contact.office}</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href={`mailto:${contact.email}`}
                  className="font-body text-body-sm text-on-surface-muted transition-colors duration-state-change hover:text-primary"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="chat" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href="https://wa.me/919496240561"
                  target="_blank"
                  rel="noreferrer"
                  className="font-body text-body-sm tabular-nums text-on-surface-muted transition-colors duration-state-change hover:text-primary"
                >
                  {contact.whatsapp}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="instagram" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href="https://www.instagram.com/archevix.in"
                  target="_blank"
                  rel="noreferrer"
                  className="font-body text-body-sm text-on-surface-muted transition-colors duration-state-change hover:text-primary"
                >
                  {contact.instagram}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="speed" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="font-body text-body-sm text-on-surface-muted">{footer.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-outline-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-body-sm text-on-surface-muted">{footer.rights}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="font-body text-body-sm text-on-surface-muted">{footer.location}</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-primary transition-colors duration-state-change hover:text-primary-hover"
            >
              {footer.backToTop}
              <Icon name="arrowUp" className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
