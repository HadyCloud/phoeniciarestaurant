import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { stripEmphasis } from "@/components/ui/Emphasis";
import { FullScreenMessage } from "@/components/ui/FullScreenMessage";
import { site } from "@/config/site";
import { getDictionary, routes } from "@/i18n";
import { getLang } from "@/lib/lang";

export async function generateMetadata(): Promise<Metadata> {
  const { notFound } = getDictionary(await getLang());
  return { title: `${stripEmphasis(notFound.title)} · ${site.name}`, robots: { index: false } };
}

export default async function NotFound() {
  const { notFound } = getDictionary(await getLang());
  return (
    <FullScreenMessage eyebrow={notFound.eyebrow} title={notFound.title} lead={notFound.lead}>
      <ButtonLink href={routes.home}>{notFound.home}</ButtonLink>
      <ButtonLink href={routes.carte} variant="underline">
        {notFound.menu}
      </ButtonLink>
    </FullScreenMessage>
  );
}
