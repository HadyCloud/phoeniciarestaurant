"use client";

import { useSyncExternalStore } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FullScreenMessage } from "@/components/ui/FullScreenMessage";
import { site, telHref } from "@/config/site";
import { getDictionary, parseLang } from "@/i18n";

const never = () => () => {};

/** Shown when a page fails to render. The language is read from the page, since the server could not answer. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const lang = useSyncExternalStore(
    never,
    () => parseLang(document.documentElement.lang),
    () => "fr" as const,
  );
  const { error } = getDictionary(lang);
  return (
    <FullScreenMessage eyebrow={error.eyebrow} title={error.title} lead={error.lead}>
      <button
        type="button"
        onClick={reset}
        className="label inline-flex min-h-12 cursor-pointer items-center bg-fg px-6 text-surface"
      >
        {error.retry}
      </button>
      <ButtonLink href={telHref()} variant="underline">
        <span dir="ltr">{site.phone.display}</span>
      </ButtonLink>
    </FullScreenMessage>
  );
}
