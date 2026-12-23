import { FilmLoop } from "@/components/motion/FilmLoop";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Arrow, Stars } from "@/components/ui/icons";
import { Poster } from "@/components/ui/Poster";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site } from "@/config/site";
import { reviews } from "@/content/reviews";
import type { Dictionary } from "@/i18n";
import { fill } from "@/lib/format";
import { ReviewsMarquee } from "./ReviewsMarquee";

const PHONE = "(max-width: 767px)";

/** "4,9/5 sur 341 avis Google", from the facts file only. */
export function ratingText(dict: Dictionary): string {
  const { score, count } = site.google.rating;
  const shown = dict.lang === "fr" ? String(score).replace(".", ",") : String(score);
  return fill(dict.reviews.rating, { score: shown, count });
}

/** The brick band: hands at work in a wide film with the Google rating, then two rows of real reviews. */
export function Reviews({ dict }: { dict: Dictionary }) {
  const r = dict.reviews;
  const write = (className: string) => (
    <ButtonLink href={site.google.writeReviewUrl} className={className} testId="write-review">
      {r.write} <Arrow />
    </ButtonLink>
  );
  return (
    <section id="avis" aria-labelledby="avis-title" className="theme-brique band bg-surface text-fg">
      <div className="container-x">
        <SectionTitle id="avis-title" eyebrow={r.eyebrow} title={r.title} />
        <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-card md:aspect-[21/9] md:rounded-[2rem] lg:mt-10">
          <Poster
            narrowWhen={PHONE}
            wide={{ src: "/video/avis-affiche", w: 1680, h: 720 }}
            narrow={{ src: "/video/avis-tel-affiche", w: 960, h: 720 }}
          />
          <FilmLoop
            testId="reviews-video"
            narrowWhen={PHONE}
            wide={{ src: "/video/avis", sizes: [720] }}
            narrow={{ src: "/video/avis-tel", sizes: [720] }}
          />
          <p className="theme-nuit absolute start-0 bottom-0 flex items-center gap-3 rounded-se-[1.25rem] bg-surface py-3.5 ps-5 pe-6 text-fg md:gap-4 md:rounded-se-[1.75rem] md:py-5 md:ps-7 md:pe-9">
            <Stars className="h-3.5 text-or md:h-5" />
            <span className="label max-md:tracking-[0.06em] md:text-[0.875rem]">{ratingText(dict)}</span>
          </p>
          <div className="theme-nuit absolute end-5 bottom-5 max-md:hidden">{write("")}</div>
        </div>
        <div className="mt-6 md:hidden">{write("w-full")}</div>
      </div>
      <div className="mt-8 md:mt-10">
        <ReviewsMarquee reviews={reviews} dict={dict} />
      </div>
    </section>
  );
}
