import type { Metadata } from "next";
import {
  CtaBand,
  PageHero,
  Process,
  Promises,
  StatsBand,
  Story,
  Values,
} from "@/components/landing/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "About — Archevix",
  description:
    "Archevix is a small team of designers and engineers in Kozhikode building honest, fixed-price websites, software and automation for Kerala businesses.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHero page="about" />
        <Story />
        <Values />
        <StatsBand />
        <Promises />
        <Process />
        <CtaBand section="about" />
      </main>
      <SiteFooter />
    </div>
  );
}
