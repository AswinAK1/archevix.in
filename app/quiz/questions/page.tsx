"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { QuizHeader, QuizNav } from "@/components/quiz-shell";
import { LanguageToggle } from "@/components/site-header";
import { Speaker } from "@/components/speaker";
import { useLanguage } from "@/lib/i18n";
import { quizQuestions, quizUi } from "@/lib/quiz-data";
import { useQuiz } from "@/lib/quiz-state";

export default function QuizQuestionsPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const ui = quizUi[lang];
  const { answers, setAnswer } = useQuiz();
  const [step, setStep] = useState(0);

  const total = quizQuestions.length;
  const question = quizQuestions[step];
  const selected = answers[question.id] ?? [];
  const canContinue = selected.length > 0;
  const progress = ((step + 1) / total) * 100;

  const speakerText = [question.title[lang], question.helper?.[lang], ...question.options.map((option) => option.label[lang])]
    .filter(Boolean)
    .join(". ");

  function choose(optionId: string) {
    if (question.type === "single") {
      setAnswer(question.id, [optionId]);
      return;
    }
    setAnswer(
      question.id,
      selected.includes(optionId)
        ? selected.filter((id) => id !== optionId)
        : [...selected, optionId],
    );
  }

  function goNext() {
    if (!canContinue) return;
    if (step === total - 1) {
      router.push("/quiz/contact");
      return;
    }
    setStep((current) => current + 1);
  }

  function goBack() {
    if (step === 0) {
      router.push("/quiz/welcome");
      return;
    }
    setStep((current) => current - 1);
  }

  return (
    <>
      <QuizHeader progress={progress} label={ui.questionOf(step + 1, total)}>
        <LanguageToggle size="sm" />
      </QuizHeader>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-gutter-lg px-5 py-6 lg:px-6 lg:py-8">
        <span className="font-label text-label-md uppercase tabular-nums text-primary sm:hidden">
          {ui.questionOf(step + 1, total)}
        </span>

        <div
          key={question.id}
          className="flex animate-fade-in flex-col gap-gutter-lg md:flex-row md:items-start md:justify-between"
        >
          <div className="flex max-w-xl flex-col gap-gutter-sm">
            <span className="hidden w-fit items-center gap-2 rounded-full border border-outline-subtle bg-surface-card/70 px-3 py-1 font-label text-label-md uppercase tabular-nums text-primary sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              {ui.questionOf(step + 1, total)}
            </span>
            <h1 className="text-balance font-headline text-headline-lg-mobile text-on-surface lg:text-headline-lg">
              {question.title[lang]}
            </h1>
            {question.helper ? (
              <p className="max-w-lg text-pretty font-body text-body-md text-on-surface-subtle lg:text-body-lg">
                {question.helper[lang]}
              </p>
            ) : null}
            {question.type === "multi" ? (
              <span className="mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-label text-label-md uppercase text-primary">
                <Icon name="checkCircle" className="h-3.5 w-3.5" />
                {ui.selectAll}
              </span>
            ) : null}
          </div>

          <Speaker text={speakerText} lang={lang} className="md:w-72" />
        </div>

        <div
          key={`${question.id}-options`}
          className={`grid animate-fade-in grid-cols-1 gap-3 ${
            question.type === "multi" ? "md:grid-cols-2" : ""
          }`}
          role={question.type === "single" ? "radiogroup" : "group"}
          aria-label={question.title[lang]}
        >
          {question.options.map((option) => {
            const isSelected = selected.includes(option.id);
            const checkIcon = isSelected
              ? question.type === "single"
                ? "checkCircle"
                : "checkbox"
              : question.type === "single"
                ? "circle"
                : "checkboxEmpty";

            return (
              <button
                key={option.id}
                type="button"
                role={question.type === "single" ? "radio" : "checkbox"}
                aria-checked={isSelected}
                onClick={() => choose(option.id)}
                className={`group flex w-full items-center justify-between gap-gutter-md rounded-lg border p-4 text-left transition-all duration-state-change ${
                  isSelected
                    ? "border-primary/60 bg-primary/[0.08]"
                    : "border-outline-subtle bg-surface-card/60 hover:border-primary/40 hover:bg-surface-card"
                }`}
              >
                <div className="flex items-center gap-gutter-md">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded border transition-colors duration-state-change ${
                      isSelected
                        ? "border-primary/50 bg-primary/15"
                        : "border-outline-subtle bg-surface group-hover:border-primary/40"
                    }`}
                  >
                    <Icon name={option.icon} className="h-5 w-5 text-primary" />
                  </span>
                  <span className="font-title text-title-md text-on-surface">{option.label[lang]}</span>
                </div>
                <Icon
                  name={checkIcon}
                  className={`h-5 w-5 shrink-0 transition-colors duration-state-change ${
                    isSelected ? "text-primary" : "text-on-surface-muted group-hover:text-primary/60"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <QuizNav
          onBack={goBack}
          onNext={goNext}
          backLabel={ui.back}
          nextLabel={ui.next}
          nextDisabled={!canContinue}
        />
      </main>
    </>
  );
}
