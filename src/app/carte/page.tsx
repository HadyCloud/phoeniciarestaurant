import type { Metadata } from "next";
import { MenuPage } from "@/components/sections/carte/MenuPage";
import { getDictionary } from "@/i18n";
import { getLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(getDictionary(await getLang()), "carte");
}

export default async function Page() {
  return <MenuPage dict={getDictionary(await getLang())} />;
}
