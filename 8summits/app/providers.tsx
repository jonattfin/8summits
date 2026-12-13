"use client";

import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "ro";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
}>({
  language: "en",
  setLanguage: () => undefined,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const saved = window.localStorage.getItem("8summits-language");
      const nextLanguage = saved === "ro" ? "ro" : "en";
      setLanguageState(nextLanguage);
      document.documentElement.lang = nextLanguage;
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem("8summits-language", nextLanguage);
    document.documentElement.lang = nextLanguage;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <ChakraProvider value={defaultSystem}>{children}</ChakraProvider>
    </LanguageContext.Provider>
  );
}
