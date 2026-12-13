"use client";

import { Box, Button, Flex } from "@chakra-ui/react";
import { Globe2, Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "../providers";

export function SiteHeader() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const { language, setLanguage } = useLanguage();
  const navigation = language === "en"
    ? [
        ["ADVENTURES", "adventures"],
        ["PHILOSOPHY", "philosophy"],
        ["ROUTES", "routes"],
        ["JOURNAL", "journal"],
        ["GUIDES", "guides"],
        ["FAQ", "faq"],
        ["ABOUT", "about"],
      ]
    : [
        ["AVENTURI", "adventures"],
        ["FILOSOFIE", "philosophy"],
        ["TRASEE", "routes"],
        ["JURNAL", "journal"],
        ["GHIDURI", "guides"],
        ["INTREBARI", "faq"],
        ["DESPRE", "about"],
      ];

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const saved = window.localStorage.getItem("8summits-theme");
      const nextTheme = saved === "light" || saved === "dark"
        ? saved
        : "dark";
      setTheme(nextTheme);
      document.documentElement.dataset.theme = nextTheme;
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("8summits-theme", nextTheme);
  };

  return (
    <Box as="header" className="topbar">
      <Flex align="center" justify="space-between" h="76px">
        <Link className="brand" href="/"><Box as="span" className="brand-mark" />8SUMMITS</Link>
        <Flex className="desktop-nav" as="nav" align="center">
          {navigation.map(([label, slug]) => (
            <Link href={`/#${slug}`} key={slug}>{label}</Link>
          ))}
        </Flex>
        <Flex align="center" gap="8px">
          <Button
            className="language-button"
            aria-label={language === "en" ? "Switch to Romanian" : "Switch to English"}
            title={language === "en" ? "Romana" : "English"}
            onClick={() => setLanguage(language === "en" ? "ro" : "en")}
          >
            <Globe2 size={15} />
            <span>{language === "en" ? "EN" : "RO"}</span>
          </Button>
          <Button
            className="theme-button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            aria-pressed={theme === "dark"}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </Button>
          <Link className="nav-cta" href="/#contact">{language === "ro" ? "PLANIFICĂ" : "PLAN A TRIP"}</Link>
        </Flex>
      </Flex>
    </Box>
  );
}
