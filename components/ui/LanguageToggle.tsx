"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "inline-flex items-center p-0.5 rounded-full border text-[11px] font-semibold shrink-0",
        className
      )}
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      {(["en", "th"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            aria-label={code === "en" ? "Switch language to English" : "เปลี่ยนภาษาเป็นภาษาไทย"}
            onClick={() => setLang(code)}
            className={cn(
              "min-w-[38px] min-h-[34px] px-2.5 py-1.5 rounded-full leading-none transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
              active
                ? "text-[var(--accent)] bg-[var(--accent-muted)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
