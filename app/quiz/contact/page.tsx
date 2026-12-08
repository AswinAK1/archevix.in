"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { QuizHeader } from "@/components/quiz-shell";
import { LanguageToggle } from "@/components/site-header";
import { useLanguage } from "@/lib/i18n";
import { quizUi } from "@/lib/quiz-data";
import { useQuiz } from "@/lib/quiz-state";
import { buildRecommendation } from "@/lib/recommend";

type FormState = {
  name: string;
  phone: string;
  email: string;
  organisation: string;
  consent: boolean;
};

export default function QuizContactPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const ui = quizUi[lang];
  const { answers, contact, setContact } = useQuiz();

  const [form, setForm] = useState<FormState>({
    name: contact?.name ?? "",
    phone: contact?.phone ?? "",
    email: contact?.email ?? "",
    organisation: contact?.organisation ?? "",
    consent: contact?.consent ?? true,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");

  function update<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus((current) => (current === "error" ? "idle" : current));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "saving") return;

    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    const name = form.name.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();

    if (name.length < 2) nextErrors.name = ui.requiredName;
    if (phone.replace(/\D/g, "").length < 8) nextErrors.phone = ui.requiredPhone;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = ui.invalidEmail;
    if (!form.consent) nextErrors.consent = ui.requiredConsent;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const details = {
      name,
      phone,
      email,
      organisation: form.organisation.trim(),
      consent: form.consent,
    };
    const recommendation = buildRecommendation(answers);

    setStatus("saving");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "quiz",
          ...details,
          language: lang,
          answers,
          recommendation: {
            primary: recommendation.primary.service.id,
            match: recommendation.primary.match,
            secondary: recommendation.secondary.map((entry) => entry.service.id),
          },
        }),
      });

      if (!response.ok) throw new Error("Lead could not be saved");

      setContact(details);
      router.push("/quiz/result");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <QuizHeader progress={100} label={ui.stepComplete}>
        <LanguageToggle size="sm" />
      </QuizHeader>

      <main className="flex flex-1 items-center justify-center px-5 py-8 lg:px-6 lg:py-12">
        <div className="w-full max-w-xl rounded-lg border border-outline-subtle bg-surface-card p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-primary">{ui.contactEyebrow}</span>
            <h1 className="text-balance font-headline text-headline-lg-mobile text-on-surface sm:text-headline-lg">
              {ui.contactTitle}
            </h1>
          </div>

          <form onSubmit={submit} noValidate className="mt-gutter-lg flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md uppercase text-on-surface-subtle">{ui.name}</span>
              <input
                type="text"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Arjun Menon"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                className="field"
              />
              {errors.name ? (
                <span role="alert" className="font-body text-body-sm text-error">
                  {errors.name}
                </span>
              ) : null}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md uppercase text-on-surface-subtle">{ui.phone}</span>
              <input
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
                placeholder="+91 94962 40561"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                className="field"
              />
              {errors.phone ? (
                <span role="alert" className="font-body text-body-sm text-error">
                  {errors.phone}
                </span>
              ) : null}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md uppercase text-on-surface-subtle">
                {ui.emailOptional}
              </span>
              <div className="relative flex items-center">
                <Icon name="mail" className="pointer-events-none absolute left-3.5 h-5 w-5 text-on-surface-muted" />
                <input
                  type="email"
                  inputMode="email"
                  value={form.email}
                  onChange={(event) => update("email", event.target.value)}
                  placeholder="arjun@keralaspices.in"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  className="field pl-11"
                />
              </div>
              {errors.email ? (
                <span role="alert" className="font-body text-body-sm text-error">
                  {errors.email}
                </span>
              ) : null}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md uppercase text-on-surface-subtle">
                {ui.organisation}
              </span>
              <input
                type="text"
                value={form.organisation}
                onChange={(event) => update("organisation", event.target.value)}
                placeholder="Malabar Spice Mart"
                autoComplete="organization"
                className="field"
              />
            </label>

            <label className="flex cursor-pointer items-start gap-gutter-sm pt-2">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(event) => update("consent", event.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 rounded-sm border-outline-subtle bg-surface accent-[#D5AE72] focus:outline-none focus:ring-1 focus:ring-outline focus:ring-offset-0"
              />
              <span className="font-body text-body-sm text-on-surface-subtle">{ui.consent}</span>
            </label>
            {errors.consent ? (
              <span role="alert" className="font-body text-body-sm text-error">
                {errors.consent}
              </span>
            ) : null}

            {status === "error" ? (
              <p role="alert" className="font-body text-body-sm text-error">
                {ui.saveError}
              </p>
            ) : null}

            <div className="mt-2 flex flex-col-reverse items-stretch justify-between gap-gutter-md border-t border-outline-subtle pt-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => router.push("/quiz/questions")}
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-outline bg-transparent px-5 py-3 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-primary/10"
              >
                <Icon name="arrowLeft" className="h-4 w-4" />
                {ui.back}
              </button>
              <button
                type="submit"
                disabled={status === "saving"}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-primary px-6 py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60 sm:flex-none"
              >
                {status === "saving" ? ui.saving : ui.showRecommendation}
                <Icon name="arrowRight" className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
