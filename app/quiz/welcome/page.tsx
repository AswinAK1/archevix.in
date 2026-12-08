"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icon";
import { QuizHeader } from "@/components/quiz-shell";
import { LanguageToggle } from "@/components/site-header";
import { useLanguage } from "@/lib/i18n";
import { quizUi } from "@/lib/quiz-data";
import { useQuiz } from "@/lib/quiz-state";

export default function QuizWelcomePage() {
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  const ui = quizUi[lang];
  const { reset } = useQuiz();

  function start() {
    reset();
    router.push("/quiz/questions");
  }

  return (
    <>
      <QuizHeader>
        <LanguageToggle size="sm" />
        <Link
          href="/"
          className="font-body text-body-sm text-on-surface-muted transition-colors duration-state-change hover:text-primary"
        >
          <span className="hidden sm:inline">{ui.backToHome}</span>
          <Icon name="close" className="h-5 w-5 sm:hidden" />
        </Link>
      </QuizHeader>

      <main className="flex flex-1 items-center justify-center px-5 py-8 lg:px-6 lg:py-12">
        <div className="flex w-full max-w-xl flex-col items-center gap-gutter-lg rounded-lg border border-outline-subtle bg-surface-card p-6 text-center sm:p-10">
          <span className="font-label text-label-sm uppercase text-primary">{ui.serviceFinder}</span>

          <div className="flex flex-col gap-gutter-sm">
            <h1 className="text-balance font-headline text-headline-lg-mobile text-on-surface sm:text-headline-lg">
              {ui.welcomeTitle}
            </h1>
            <p className="font-body text-body-md text-on-surface-muted sm:text-body-lg">
              {ui.welcomeBody}
            </p>
          </div>

          <div className="flex w-full flex-col gap-gutter-sm pt-2">
            <span className="font-label text-label-md uppercase text-on-surface-subtle">
              {ui.chooseLanguage}
            </span>
            <div className="grid grid-cols-2 gap-gutter-sm sm:gap-gutter-md" role="group" aria-label={ui.chooseLanguage}>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`rounded-full border px-4 py-3.5 font-label text-label-lg transition-colors duration-state-change ${
                  lang === "en"
                    ? "border-outline bg-primary text-on-primary"
                    : "border-outline-subtle bg-surface text-on-surface hover:border-outline"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang("ml")}
                aria-pressed={lang === "ml"}
                className={`rounded-full border px-4 py-3.5 font-label text-label-lg transition-colors duration-state-change ${
                  lang === "ml"
                    ? "border-outline bg-primary text-on-primary"
                    : "border-outline-subtle bg-surface text-on-surface hover:border-outline"
                }`}
              >
                മലയാളം
              </button>
            </div>
          </div>

          <div className="inline-flex items-center gap-gutter-sm rounded-full border border-outline-subtle bg-surface px-4 py-2">
            <Icon name="soundOn" className="h-4 w-4 text-primary" />
            <span className="font-body text-body-sm text-on-surface-subtle">{ui.voiceNote}</span>
          </div>

          <button
            type="button"
            onClick={start}
            className="inline-flex w-full items-center justify-center gap-gutter-sm rounded bg-primary px-8 py-4 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
          >
            {ui.start}
            <Icon name="arrowRight" className="h-4 w-4" />
          </button>

          <p className="font-body text-body-sm text-on-surface-muted">{ui.savedNote}</p>
        </div>
      </main>
    </>
  );
}
