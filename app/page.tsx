import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  CtaBand,
  Hero,
  HomeAbout,
  Process,
  QuizBanner,
  ServicesPreview,
} from "@/components/landing/sections";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <ServicesPreview />
        <QuizBanner />
        <Process />
        <HomeAbout />
        <CtaBand section="home" />
      </main>
      <SiteFooter />
    </div>
  );
}
