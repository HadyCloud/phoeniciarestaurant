import type { Metadata } from "next";
import { HomePage } from "@/components/sections/home/HomePage";
import { getDictionary } from "@/i18n";
import { getLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(getDictionary(await getLang()), "home");
}

export default async function Page() {
  return <HomePage dict={getDictionary(await getLang())} />;
}
