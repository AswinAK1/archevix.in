"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { defaultVoiceFor, voicesByLang, type VoiceId } from "@/lib/voices";

type Status = "idle" | "playing" | "paused";

export function useSpeech(text: string, lang: Lang) {
  const [status, setStatus] = useState<Status>("idle");
  const [rate, setRate] = useState(1);
  const [voice, setVoiceState] = useState<VoiceId>(() => defaultVoiceFor(lang));
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Remember the chosen voice per language.
  useEffect(() => {
    const fallback = defaultVoiceFor(lang);
    try {
      const stored = window.localStorage.getItem(`archevix-voice-${lang}`) as VoiceId | null;
      const valid = stored && voicesByLang[lang].some((option) => option.id === stored);
      setVoiceState(valid ? (stored as VoiceId) : fallback);
    } catch {
      setVoiceState(fallback);
    }
  }, [lang]);

  const setVoice = useCallback(
    (next: VoiceId) => {
      setVoiceState(next);
      try {
        window.localStorage.setItem(`archevix-voice-${lang}`, next);
      } catch {
        // The voice still applies for this page view.
      }
    },
    [lang],
  );

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setStatus("idle");
  }, []);

  // Preload the clip so the first tap plays immediately, and reset on new text.
  useEffect(() => {
    if (!text) {
      setAudioUrl(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    let createdUrl: string | null = null;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setStatus("idle");
    setFailed(false);
    setLoading(true);

    (async () => {
      try {
        const response = await fetch("/api/speech", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, voice }),
          signal: controller.signal,
        });

        if (!response.ok) throw new Error(`Speech request failed: ${response.status}`);

        const blob = await response.blob();
        if (controller.signal.aborted) return;

        createdUrl = URL.createObjectURL(blob);
        setAudioUrl(createdUrl);
        setLoading(false);
      } catch {
        if (controller.signal.aborted) return;
        setAudioUrl(null);
        setFailed(true);
        setLoading(false);
      }
    })();

    return () => {
      controller.abort();
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [text, voice]);

  // Stop audio when the question changes.
  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [text, voice]);

  const speakWithDevice = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === "ml" ? "ml-IN" : "en-IN";
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((item) =>
      item.lang.toLowerCase().startsWith(lang === "ml" ? "ml" : "en"),
    );
    if (match) utterance.voice = match;
    utterance.rate = rate;
    utterance.onend = () => setStatus("idle");
    utterance.onerror = () => setStatus("idle");
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setStatus("playing");
  }, [lang, rate, text]);

  const playClip = useCallback(
    (url: string) => {
      const audio = new Audio(url);
      audio.playbackRate = rate;
      audio.preservesPitch = true;
      audio.onended = () => {
        if (audioRef.current !== audio) return;
        setStatus("idle");
        audioRef.current = null;
      };
      audio.onerror = () => {
        if (audioRef.current !== audio) return;
        setStatus("idle");
        setFailed(true);
      };
      audioRef.current = audio;
      void audio
        .play()
        .then(() => {
          if (audioRef.current === audio) setStatus("playing");
        })
        .catch(() => {
          if (audioRef.current === audio) setStatus("idle");
        });
    },
    [rate],
  );

  const toggle = useCallback(() => {
    if (status === "playing") {
      audioRef.current?.pause();
      setStatus("paused");
      return;
    }

    if (status === "paused" && audioRef.current) {
      const audio = audioRef.current;
      void audio.play().then(() => {
        if (audioRef.current === audio) setStatus("playing");
      });
      return;
    }

    if (audioUrl) {
      playClip(audioUrl);
      return;
    }

    if (!loading) speakWithDevice();
  }, [audioUrl, loading, playClip, speakWithDevice, status]);

  const changeRate = useCallback(
    (nextRate: number) => {
      setRate(nextRate);
      if (audioRef.current) audioRef.current.playbackRate = nextRate;
    },
    [],
  );

  return {
    status,
    rate,
    supported: true,
    loading,
    failed,
    toggle,
    changeRate,
    stop,
    voice,
    setVoice,
  };
}
