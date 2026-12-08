import type { Metadata } from "next";
import {
  Compare,
  CtaBand,
  FinderSteps,
  Industries,
  PageHero,
} from "@/components/landing/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Solutions — Archevix",
  description:
    "Find where your business should start online. Solutions for Kerala retail, clinics, restaurants, manufacturers and startups, with a bilingual service finder.",
};

export default function SolutionsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHero page="solutions" />
        <Industries />
        <FinderSteps />
        <Compare />
        <CtaBand section="solutions" />
      </main>
      <SiteFooter />
    </div>
  );
}
