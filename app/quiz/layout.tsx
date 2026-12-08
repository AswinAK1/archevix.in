import Image from "next/image";
import { LanguageProvider } from "@/lib/i18n";
import { QuizProvider } from "@/lib/quiz-state";

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider storageKey="archevix-quiz-language">
      <QuizProvider>
        <div className="relative isolate flex min-h-screen flex-col bg-surface text-on-surface">
          <div className="pointer-events-none fixed inset-0 -z-10">
            <Image
              src="/images/mesh-bg.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-surface/75 via-surface/85 to-surface" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_-5%,rgba(213,174,114,0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_105%,rgba(29,70,119,0.3),transparent_60%)]" />
            <div className="absolute -left-24 top-1/4 h-72 w-72 animate-float-slow rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -right-20 bottom-10 h-80 w-80 animate-float-slower rounded-full bg-archevix-navy/30 blur-3xl" />
          </div>
          {children}
        </div>
      </QuizProvider>
    </LanguageProvider>
  );
}
