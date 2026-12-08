import type { Metadata } from "next";
import { ContactPanel, FaqSection, PageHero } from "@/components/landing/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Contact — Archevix",
  description:
    "Talk to Archevix in Peruvayal, Kozhikode about a website, online store, automation, custom software or mobile app. Replies within one business day.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHero page="contact" />
        <ContactPanel />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
