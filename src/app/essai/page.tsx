import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Liste } from "@/components/sections/home/essai/Liste";
import { Pile } from "@/components/sections/home/essai/Pile";
import { Filet } from "@/components/ui/Ornament";
import { SITE_URL } from "@/config/site";
import { getDictionary } from "@/i18n";
import { getLang } from "@/lib/lang";
import "./essai.css";

export const metadata: Metadata = { title: "Essai", robots: { index: false, follow: false } };

function Repere({ children }: { children: string }) {
  return (
    <div className="theme-paper container-x bg-surface pt-14 text-center text-fg">
      <Filet className="mx-auto max-w-80" />
      <p className="label mt-5">{children}</p>
    </div>
  );
}

/**
 * TEMPORARY: two other ways to show the five dishes, to be deleted once one is chosen, with components/sections/home/essai.
 * Linked from nowhere, hidden from search engines, and absent from any address but a trial one.
 */
export default async function Page() {
  if (process.env.NODE_ENV === "production" && !SITE_URL.endsWith(".workers.dev")) notFound();
  const dict = getDictionary(await getLang());
  return (
    <div className="pt-(--header-h)">
      <h1 className="sr-only">Deux autres présentations des cinq signatures</h1>
      <Repere>Autre piste : la pile</Repere>
      <Pile dict={dict} />
      <Repere>Autre piste : la liste</Repere>
      <Liste dict={dict} />
    </div>
  );
}
