"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { Icon } from "@/components/icon";
import { QuizHeader } from "@/components/quiz-shell";
import { LanguageToggle } from "@/components/site-header";
import { useSpeech } from "@/hooks/use-speech";
import { useLanguage } from "@/lib/i18n";
import { quizQuestions, quizUi } from "@/lib/quiz-data";
import { useQuiz } from "@/lib/quiz-state";
import { buildRecommendation, summariseAnswers } from "@/lib/recommend";

function MatchBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="font-body text-body-sm text-on-surface-muted">{label}</span>
        <span className="font-label text-label-lg tabular-nums text-primary">{value}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
        <div className="h-full rounded-full bg-primary" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function QuizResultPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const ui = quizUi[lang];
  const { answers, contact, hydrated, reset } = useQuiz();

  const complete = quizQuestions.every((question) => (answers[question.id]?.length ?? 0) > 0);
  const ready = hydrated && complete && Boolean(contact);

  const recommendation = useMemo(
    () => (ready ? buildRecommendation(answers) : null),
    [answers, ready],
  );
  const summary = useMemo(() => summariseAnswers(answers, lang), [answers, lang]);

  const speechText = recommendation
    ? [
        ui.resultTitle,
        recommendation.primary.service.title[lang],
        recommendation.primary.service.summary[lang],
        ...recommendation.primary.service.bullets.map((bullet) => bullet[lang]),
        ui.alsoRecommended,
        ...recommendation.secondary.map((entry) => entry.service.title[lang]),
      ].join(". ")
    : "";

  const speech = useSpeech(speechText, lang);

  function retake() {
    reset();
    router.push("/quiz/welcome");
  }

  const whatsappMessage = recommendation
    ? [
        "Hi Archevix, I completed the service finder.",
        contact ? `Name: ${contact.name}` : "",
        contact?.organisation ? `Business: ${contact.organisation}` : "",
        `Recommended: ${recommendation.primary.service.title.en}`,
        summary.length > 0 ? `Answers: ${summary.join(", ")}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    : "";

  const whatsappHref = `https://wa.me/919496240561?text=${encodeURIComponent(whatsappMessage)}`;

  if (!hydrated) {
    return (
      <>
        <QuizHeader>
          <LanguageToggle size="sm" />
        </QuizHeader>
        <main className="flex-1" />
      </>
    );
  }

  if (!ready || !recommendation) {
    return (
      <>
        <QuizHeader>
          <LanguageToggle size="sm" />
        </QuizHeader>
        <main className="flex flex-1 items-center justify-center px-5 py-12">
          <div className="flex w-full max-w-xl flex-col items-center gap-gutter-lg rounded-lg border border-outline-subtle bg-surface-card p-8 text-center sm:p-10">
            <Icon name="personSearch" className="h-10 w-10 text-primary" />
            <h1 className="text-balance font-headline text-headline-lg-mobile text-on-surface">
              {ui.incompleteTitle}
            </h1>
            <p className="font-body text-body-md text-on-surface-muted">{ui.incompleteBody}</p>
            <Link
              href={contact ? "/quiz/contact" : "/quiz/questions"}
              className="inline-flex items-center justify-center gap-gutter-sm rounded bg-primary px-6 py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
            >
              {contact ? ui.showRecommendation : ui.startQuiz}
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </main>
      </>
    );
  }

  const primary = recommendation.primary;

  return (
    <>
      <QuizHeader>
        <button
          type="button"
          onClick={speech.toggle}
          disabled={!speech.supported}
          className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-card px-3 py-2 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4"
        >
          <Icon name={speech.status === "playing" ? "pause" : "soundOn"} className="h-4 w-4" />
          <span className="hidden sm:inline">{ui.listenToResult}</span>
        </button>
        <LanguageToggle size="sm" />
      </QuizHeader>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-gutter-xl px-5 py-8 lg:px-6 lg:py-10">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-primary">{ui.resultEyebrow}</span>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface lg:text-headline-lg">
            {ui.resultTitle}
          </h1>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-body-md text-on-surface-muted">
            <span>{ui.basedOn}:</span>
            {summary.map((item, index) => (
              <span key={`${item}-${index}`} className="flex items-center gap-2">
                <span className="text-on-surface">{item}</span>
                {index < summary.length - 1 ? <span aria-hidden="true">·</span> : null}
              </span>
            ))}
          </p>
          {contact?.name ? (
            <p className="font-body text-body-sm text-on-surface-muted">
              {ui.preparedFor} {contact.name}
              {contact.organisation ? ` · ${contact.organisation}` : ""}
            </p>
          ) : null}
        </div>

        <article className="flex flex-col gap-gutter-lg rounded-lg border border-outline bg-surface-card p-6 lg:p-8">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-center">
            <div className="flex items-center gap-gutter-md">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-outline bg-surface">
                <Icon name={primary.service.icon} className="h-6 w-6 text-primary" />
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-primary">{ui.bestFit}</span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  {primary.service.title[lang]}
                </h2>
              </div>
            </div>
            <div className="w-full md:w-56">
              <MatchBar value={primary.match} label={ui.matchStrength} />
            </div>
          </div>

          <p className="max-w-3xl font-body text-body-md text-on-surface-subtle lg:text-body-lg">
            {primary.service.summary[lang]}
          </p>

          <ul className="grid grid-cols-1 gap-gutter-sm pt-2 md:grid-cols-2">
            {primary.service.bullets.map((bullet) => (
              <li key={bullet.en} className="flex items-start gap-2 font-body text-body-md text-on-surface">
                <Icon name="checkCircle" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{bullet[lang]}</span>
              </li>
            ))}
          </ul>
        </article>

        {recommendation.secondary.length > 0 ? (
          <div className="flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-lg text-on-surface">{ui.alsoRecommended}</h3>
            <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-2 md:gap-gutter-lg">
              {recommendation.secondary.map((entry) => (
                <article
                  key={entry.service.id}
                  className="flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-outline-subtle bg-surface-card p-6 transition-colors duration-state-change hover:border-outline"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <Icon name={entry.service.icon} className="h-6 w-6 text-primary" />
                      <h4 className="font-title text-title-md text-on-surface">{entry.service.title[lang]}</h4>
                    </div>
                    <p className="text-balance font-body text-body-sm text-on-surface-muted">
                      {entry.service.summary[lang]}
                    </p>
                  </div>
                  <div className="pt-2">
                    <MatchBar value={entry.match} label={ui.matchStrength} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-col justify-between gap-gutter-md border-t border-outline-subtle pt-4 lg:flex-row lg:items-center">
          <div className="flex flex-col items-stretch gap-gutter-md sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded bg-primary px-6 py-3.5 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
            >
              {ui.bookConsultation}
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded border border-outline bg-transparent px-6 py-3.5 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-primary/10"
            >
              <Icon name="chat" className="h-4 w-4" />
              {ui.chatWhatsApp}
            </a>
          </div>

          <button
            type="button"
            onClick={retake}
            className="self-start font-body text-body-md text-on-surface-muted underline underline-offset-4 transition-colors duration-state-change hover:text-primary lg:self-auto"
          >
            {ui.retake}
          </button>
        </div>

        <p className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-outline-subtle pt-4 font-body text-body-sm text-on-surface-muted">
          <a
            href="mailto:business.archevix@gmail.com"
            className="transition-colors duration-state-change hover:text-primary"
          >
            business.archevix@gmail.com
          </a>
          <a
            href="tel:+919496240561"
            className="tabular-nums transition-colors duration-state-change hover:text-primary"
          >
            +91 94962 40561
          </a>
          <a
            href="https://www.instagram.com/archevix.in"
            target="_blank"
            rel="noreferrer"
            className="transition-colors duration-state-change hover:text-primary"
          >
            @archevix.in
          </a>
        </p>
      </main>
    </>
  );
}
