"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Lang = "en" | "ml";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "archevix-language";

export function LanguageProvider({
  children,
  storageKey = STORAGE_KEY,
  persist = true,
}: {
  children: React.ReactNode;
  storageKey?: string;
  persist?: boolean;
}) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    if (!persist) return;
    const stored = window.localStorage.getItem(storageKey);
    if (stored === "en" || stored === "ml") {
      setLangState(stored);
    }
  }, [persist, storageKey]);

  const setLang = useCallback(
    (next: Lang) => {
      setLangState(next);
      if (!persist) return;
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        // Language still applies for this session if storage is unavailable.
      }
    },
    [persist, storageKey],
  );

  useEffect(() => {
    document.documentElement.lang = lang === "ml" ? "ml" : "en";
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
