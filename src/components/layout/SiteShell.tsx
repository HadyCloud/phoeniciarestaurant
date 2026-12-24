import type { ReactNode } from "react";
import { fontVariables } from "@/app/fonts";
import { JsonLd } from "@/components/ui/JsonLd";
import { dirOf, getDictionary, type Lang } from "@/i18n";
import { MOTION_SCRIPT } from "@/lib/motion-script";
import { restaurantJsonLd } from "@/lib/seo";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MotionToggle } from "./MotionToggle";
import { Providers } from "./Providers";
import { Ticker } from "./Ticker";

/** Without JavaScript, shows what waits for a reveal. */
const NO_SCRIPT = "[data-reveal]{transform:none!important;clip-path:none!important;opacity:1!important}";

/** Out of sight until the keyboard reaches it. */
const KEYBOARD_ONLY =
  "label sr-only z-[110] cursor-pointer bg-fg text-surface focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:px-5 focus:py-4";

/** Root document of every page, in the visitor's language. */
export function SiteShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const dict = getDictionary(lang);
  return (
    <html lang={lang} dir={dirOf(lang)} className={fontVariables} suppressHydrationWarning>
      {/* biome-ignore lint/style/noHeadElement: the App Router root layout is where <head> belongs */}
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: constant script, runs before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
        <noscript>
          {/* biome-ignore lint/security/noDangerouslySetInnerHtml: constant style */}
          <style dangerouslySetInnerHTML={{ __html: NO_SCRIPT }} />
        </noscript>
      </head>
      <body className="theme-paper bg-surface text-fg">
        <a href="#contenu" className={KEYBOARD_ONLY}>
          {dict.a11y.skip}
        </a>
        <Providers>
          <header className="fixed inset-x-0 top-0 z-[75]">
            <MotionToggle pause={dict.a11y.pause} play={dict.a11y.play} className={KEYBOARD_ONLY} />
            <Ticker dict={dict} />
            <Header dict={dict} />
          </header>
          <main id="contenu" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer dict={dict} />
        </Providers>
        <div aria-hidden="true" className="grain" />
        <JsonLd data={restaurantJsonLd()} />
      </body>
    </html>
  );
}
