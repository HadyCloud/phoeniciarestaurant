import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal/LegalPage";
import { getDictionary } from "@/i18n";
import { getLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(getDictionary(await getLang()), "legal");
}

export default async function Page() {
  return <LegalPage dict={getDictionary(await getLang())} />;
}
