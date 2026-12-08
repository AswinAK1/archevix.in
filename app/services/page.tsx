import type { Metadata } from "next";
import {
  Capabilities,
  CtaBand,
  EngagementModels,
  PageHero,
  ServicesDetail,
} from "@/components/landing/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Services — Archevix",
  description:
    "Websites, e-commerce stores, WhatsApp automation, custom ERP software and mobile apps built for Kerala businesses by Archevix.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHero page="services" />
        <Capabilities />
        <ServicesDetail />
        <EngagementModels />
        <CtaBand section="services" />
      </main>
      <SiteFooter />
    </div>
  );
}
