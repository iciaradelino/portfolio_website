"use client";

import { useLanguage, type Locale } from "../i18n/LanguageProvider";
import { dictionaries } from "../i18n/dictionaries";

const OPTIONS: { id: Locale; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "es", label: "ES" },
];

export default function LanguageToggle() {
  const { locale, setLocale } = useLanguage();
  const t = dictionaries[locale];

  return (
    <div
      className="flex items-center text-xs font-medium tracking-wide"
      role="group"
      aria-label={t.ui.language}
    >
      {OPTIONS.map((opt, index) => (
        <span key={opt.id} className="flex items-center">
          {index > 0 && (
            <span className="text-subtle px-0.5" aria-hidden="true">
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLocale(opt.id)}
            aria-pressed={locale === opt.id}
            className={`px-1.5 py-1 rounded-full transition-colors ${
              locale === opt.id
                ? "text-accent"
                : "text-subtle hover:text-foreground"
            }`}
          >
            {opt.label}
          </button>
        </span>
      ))}
    </div>
  );
}
