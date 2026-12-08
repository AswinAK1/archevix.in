"use client";

import { Icon } from "@/components/icon";
import { useSpeech } from "@/hooks/use-speech";
import type { Lang } from "@/lib/i18n";
import { quizUi } from "@/lib/quiz-data";
import { voicesByLang, type VoiceId } from "@/lib/voices";

export function Speaker({ text, lang, className = "" }: { text: string; lang: Lang; className?: string }) {
  const ui = quizUi[lang];
  const { status, rate, loading, failed, supported, toggle, changeRate, voice, setVoice } = useSpeech(
    text,
    lang,
  );
  const options = voicesByLang[lang];

  const stateLabel = loading
    ? ui.voiceLoading
    : status === "playing"
      ? ui.playing
      : status === "paused"
        ? ui.paused
        : ui.tapToListen;

  return (
    <div
      className={`relative flex shrink-0 flex-col gap-gutter-sm overflow-hidden rounded-lg border border-outline-subtle bg-surface-card/70 p-4 backdrop-blur-sm ${className}`}
    >
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden="true"
      />

      <div className="flex items-center gap-gutter-md">
        <button
          type="button"
          onClick={toggle}
          disabled={!supported || loading}
          aria-label={`${ui.listen} — ${stateLabel}`}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary transition-colors duration-state-change hover:bg-primary-hover disabled:cursor-wait disabled:opacity-50"
        >
          <Icon name={status === "playing" ? "pause" : "play"} className="h-5 w-5" />
        </button>
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-label text-label-lg text-on-surface">
            {lang === "en" ? `Listen or കേൾക്കുക` : `കേൾക്കുക or Listen`}
          </span>
          <div className="mt-0.5 flex items-center gap-2">
            <div className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
              {[14, 10, 13, 8].map((height, index) => (
                <span
                  key={index}
                  className={`w-0.5 rounded-full bg-primary transition-opacity ${
                    status === "playing" ? "animate-wave" : ""
                  }`}
                  style={{
                    height: `${height}px`,
                    animationDelay: `${index * 0.15}s`,
                    opacity: status === "playing" ? 1 : 0.35,
                  }}
                />
              ))}
            </div>
            <span className="truncate font-body text-body-sm text-primary">{stateLabel}</span>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center justify-between gap-gutter-sm border-t border-outline-subtle/70 pt-2.5">
        <span className="font-body text-body-sm text-on-surface-muted">{ui.speed}</span>
        <div className="inline-flex items-center gap-1 rounded-full border border-outline-subtle bg-surface/70 p-0.5">
          {[1, 0.75].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => changeRate(value)}
              aria-pressed={rate === value}
              className={`rounded-full px-2.5 py-0.5 transition-colors duration-state-change ${
                rate === value
                  ? "bg-primary font-label text-label-md text-on-primary"
                  : "font-body text-body-sm text-on-surface-muted hover:text-on-surface"
              }`}
            >
              {value}x
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5 border-t border-outline-subtle/70 pt-2.5">
        <label htmlFor="speech-voice" className="font-body text-body-sm text-on-surface-muted">
          {ui.voice}
        </label>
        <select
          id="speech-voice"
          value={voice}
          onChange={(event) => setVoice(event.target.value as VoiceId)}
          className="w-full rounded border border-outline-subtle bg-surface px-2 py-1.5 font-body text-body-sm text-on-surface transition-colors duration-state-change hover:border-outline focus:border-outline focus:outline-none"
        >
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name} — {option.gender === "female" ? ui.voiceFemale : ui.voiceMale}
            </option>
          ))}
        </select>

        <p className={`text-[11px] leading-4 ${failed ? "text-error" : "text-on-surface-muted"}`}>
          {failed ? ui.voiceFallback : ui.neuralNote}
        </p>
      </div>
    </div>
  );
}
