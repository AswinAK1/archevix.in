"use client";

import { Icon } from "@/components/icon";
import { Logo } from "@/components/logo";
import { useLanguage } from "@/lib/i18n";

export function QuizHeader({
  progress,
  label,
  children,
}: {
  progress?: number;
  label?: string;
  children?: React.ReactNode;
}) {
  const { lang, setLang } = useLanguage();

  return (
    <header className="sticky top-0 z-30 border-b border-outline-subtle bg-surface/70 backdrop-blur-md">
      {typeof progress === "number" ? (
        <div className="h-[3px] w-full bg-surface-card/80" aria-hidden="true">
          <div
            className="h-[3px] rounded-r-full bg-gradient-to-r from-primary/70 via-primary to-primary/80 transition-all duration-surface-enter"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      ) : null}

      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-gutter-md px-5 sm:h-20 lg:px-6">
        <Logo compact markClassName="h-7 w-auto" />

        {label ? (
          <span className="hidden items-center gap-2 rounded-full border border-outline-subtle bg-surface-card/70 px-3 py-1 font-label text-label-md uppercase tabular-nums text-primary sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            {label}
          </span>
        ) : null}

        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md">
          {lang === "ml" ? (
            <button
              type="button"
              onClick={() => setLang("en")}
              className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-primary/10 px-3 py-1.5 font-label text-label-md uppercase text-primary transition-colors duration-state-change hover:bg-primary/20"
            >
              <Icon name="translate" className="h-4 w-4" />
              {/* <span className="hidden sm:inline">Convert to English</span>
              <span className="sm:hidden">English</span> */}
            </button>
          ) : null}
          {children}
        </div>
      </div>
    </header>
  );
}

export function QuizNav({
  onBack,
  onNext,
  backLabel,
  nextLabel,
  nextDisabled = false,
  nextIcon = "arrowRight",
}: {
  onBack: () => void;
  onNext: () => void;
  backLabel: string;
  nextLabel: string;
  nextDisabled?: boolean;
  nextIcon?: "arrowRight" | "check";
}) {
  return (
    <div className="flex items-center justify-between gap-gutter-md rounded-lg border border-outline-subtle bg-surface-card/60 p-3 backdrop-blur-sm sm:p-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center justify-center gap-gutter-sm rounded border border-outline-subtle bg-surface/60 px-4 py-3 font-label text-label-lg text-primary transition-colors duration-state-change hover:border-primary/50 hover:bg-primary/10 sm:px-5"
      >
        <Icon name="arrowLeft" className="h-4 w-4" />
        {backLabel}
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={nextDisabled}
        className="inline-flex flex-1 items-center justify-center gap-gutter-sm rounded bg-primary px-6 py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:px-8"
      >
        {nextLabel}
        <Icon name={nextIcon === "check" ? "checkCircle" : "arrowRight"} className="h-4 w-4" />
      </button>
    </div>
  );
}
