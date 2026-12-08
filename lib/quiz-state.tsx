"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Answers } from "@/lib/quiz-data";

export type ContactDetails = {
  name: string;
  phone: string;
  email: string;
  organisation: string;
  consent: boolean;
};

type QuizState = {
  answers: Answers;
  contact: ContactDetails | null;
};

type QuizContextValue = QuizState & {
  hydrated: boolean;
  setAnswer: (questionId: string, optionIds: string[]) => void;
  setContact: (contact: ContactDetails) => void;
  reset: () => void;
};

const QuizContext = createContext<QuizContextValue | null>(null);
const STORAGE_KEY = "archevix-quiz";
const EMPTY: QuizState = { answers: {}, contact: null };

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<QuizState>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<QuizState>;
        setState({
          answers: parsed.answers ?? {},
          contact: parsed.contact ?? null,
        });
      }
    } catch {
      // A corrupt or unavailable store simply starts a fresh quiz.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // State still works for this page view.
    }
  }, [state, hydrated]);

  const setAnswer = useCallback((questionId: string, optionIds: string[]) => {
    setState((current) => ({
      ...current,
      answers: { ...current.answers, [questionId]: optionIds },
    }));
  }, []);

  const setContact = useCallback((contact: ContactDetails) => {
    setState((current) => ({ ...current, contact }));
  }, []);

  const reset = useCallback(() => {
    setState(EMPTY);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing else to clear.
    }
  }, []);

  const value = useMemo(
    () => ({ ...state, hydrated, setAnswer, setContact, reset }),
    [state, hydrated, setAnswer, setContact, reset],
  );

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz must be used inside QuizProvider");
  }
  return context;
}
