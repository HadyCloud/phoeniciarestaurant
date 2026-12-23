"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { type Dictionary, LANG_COOKIE, LANGS, type Lang } from "@/i18n";
import { cn } from "@/lib/format";

/**
 * FR · EN · AR. Switching stays on the same page: the choice goes into a small preference cookie (set only when the
 * visitor clicks) and the server renders the page again in that language.
 */
export function LangToggle({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const current = dict.lang as Lang;

  const choose = (lang: Lang) => {
    if (lang === current) return;
    // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API is not available in every browser yet
    document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  };

  return (
    // biome-ignore lint/a11y/useSemanticElements: three buttons, not the fields of a form
    <div
      role="group"
      aria-label={dict.a11y.language}
      aria-busy={pending}
      dir="ltr"
      className="label flex items-center"
    >
      {LANGS.map((lang, i) => (
        <button
          key={lang}
          type="button"
          aria-pressed={lang === current}
          aria-label={`${lang.toUpperCase()}, ${dict.a11y.langNames[lang]}`}
          onClick={() => choose(lang)}
          data-testid={`lang-${lang}`}
          className={cn(
            "label relative inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center transition-colors duration-500",
            lang === current ? "text-accent" : "text-muted hover:text-fg",
          )}
        >
          {i > 0 && (
            <span aria-hidden="true" className="absolute left-0 -translate-x-1/2 text-muted">
              ·
            </span>
          )}
          {lang}
        </button>
      ))}
    </div>
  );
}
