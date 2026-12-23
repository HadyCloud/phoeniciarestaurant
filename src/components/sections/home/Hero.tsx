import { preload } from "react-dom";
import { FilmLoop } from "@/components/motion/FilmLoop";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { Arcade } from "@/components/ui/Ornament";
import { Poster } from "@/components/ui/Poster";
import { ReserveLink } from "@/components/ui/ReserveLink";
import { site } from "@/config/site";
import { type Dictionary, routes } from "@/i18n";

/** Upright screens (phones, tablets held upright) get the film cut for them, not a slice of the wide one. */
const UPRIGHT = "(max-aspect-ratio: 1/1)";

/** Full-height film of the counter and the kitchen; the logo is the page's title. */
export function Hero({ dict }: { dict: Dictionary }) {
  // CSS masks are fetched in CORS mode: the preload has to match, or the file is downloaded twice.
  preload("/brand/logo.svg", { as: "image", crossOrigin: "anonymous", fetchPriority: "high" });
  return (
    <section
      aria-labelledby="hero-title"
      className="theme-charbon relative h-[100svh] min-h-[36rem] overflow-hidden bg-surface text-fg"
    >
      <Poster
        priority
        narrowWhen={UPRIGHT}
        wide={{ src: "/video/hero-affiche", w: 1920, h: 1080 }}
        narrow={{ src: "/video/hero-tel-affiche", w: 720, h: 1280 }}
      />
      <FilmLoop
        testId="hero-video"
        narrowWhen={UPRIGHT}
        wide={{ src: "/video/hero", sizes: [720, 1080] }}
        narrow={{ src: "/video/hero-tel", sizes: [720] }}
      />
      <div aria-hidden="true" className="film-shade absolute inset-0" />

      <div className="container-x absolute inset-x-0 bottom-0 pb-[calc(1.5rem+clamp(1.5rem,4.5svh,3.5rem))]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h1 id="hero-title">
            <span className="sr-only">
              {site.name}, {dict.hero.kind}
            </span>
            <Logo metal className="w-[min(72vw,19rem,54svh)] lg:w-[min(40vw,34rem,76svh)]" />
          </h1>
          <div className="lg:flex lg:flex-col lg:items-end lg:pb-1.5">
            <p className="display text-balance text-title lg:text-end">{dict.hero.tagline}</p>
            <div className="fade-in mt-4 flex flex-wrap items-center gap-x-7 gap-y-1 lg:mt-6 lg:gap-x-9">
              <ReserveLink dict={dict} label={dict.hero.reserve} testId="hero-reserve" />
              <ButtonLink href={routes.carte} variant="underline" testId="hero-carte">
                {dict.hero.menu}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
      <Arcade className="absolute inset-x-0 -bottom-px text-paper" />
    </section>
  );
}
