"use client";

import { IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
import { dictionaries } from "../i18n/dictionaries";
import { useLanguage } from "../i18n/LanguageProvider";

const STORAGE_KEY = "theme";

function applyTheme(theme: "dark" | "light") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem(STORAGE_KEY, theme);
}

export default function ThemeToggle() {
  const { locale } = useLanguage();
  const t = dictionaries[locale];

  const toggleTheme = () => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    applyTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t.ui.toggleTheme}
      className="p-2 rounded-full text-foreground hover:text-accent transition-colors"
    >
      <IoSunnyOutline className="hidden dark:block w-5 h-5" aria-hidden="true" />
      <IoMoonOutline className="block dark:hidden w-5 h-5" aria-hidden="true" />
    </button>
  );
}
