import { Stars } from "@/components/ui/icons";
import type { Review } from "@/content/reviews";
import type { Dictionary } from "@/i18n";
import { fill } from "@/lib/format";

/** Reviews stay in the language they were written in, whatever the language of the page. */
function Card({ review, stars }: { review: Review; stars: string }) {
  return (
    <li
      lang="fr"
      dir="ltr"
      className="theme-paper flex w-[17.5rem] shrink-0 flex-col justify-between gap-4 rounded-[1.25rem] bg-surface p-5 text-[1.0625rem] text-fg md:w-[22.5rem] md:p-6"
    >
      <blockquote className="leading-normal">
        <span className="text-accent">«&nbsp;</span>
        {review.text.replace(/ ([!?:;])/g, "\u00a0$1")}
        <span className="text-accent">&nbsp;»</span>
      </blockquote>
      <p className="flex items-center justify-between gap-3">
        <span className="label text-muted">{review.author}</span>
        <Stars rating={review.rating} className="h-3.5 text-accent" />
        <span className="sr-only">{fill(stars, { n: review.rating })}</span>
      </p>
    </li>
  );
}

function Row({ reviews, reverse, stars }: { reviews: readonly Review[]; reverse?: boolean; stars: string }) {
  return (
    <div className="marquee-track" data-reverse={reverse}>
      {[0, 1, 2].map((copy) => (
        <ul key={copy} className="flex shrink-0 gap-4 pe-4" aria-hidden={copy > 0 || undefined}>
          {reviews.map((r) => (
            <Card key={r.id} review={r} stars={stars} />
          ))}
        </ul>
      ))}
    </div>
  );
}

/**
 * Two rows drifting in opposite directions. They stop under the pointer, on focus, and for reduced motion.
 * `relative` matters: without it the hidden texts of the cards escape the clipping and widen the page on phones.
 */
export function ReviewsMarquee({ reviews, dict }: { reviews: readonly Review[]; dict: Dictionary }) {
  const half = Math.ceil(reviews.length / 2);
  return (
    // biome-ignore lint/a11y/useSemanticElements: two rows of quotes, not the fields of a form
    <div
      role="group"
      aria-label={dict.a11y.reviews}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: focusing the rows stops them, and lets the arrow keys scroll them
      tabIndex={0}
      dir="ltr"
      className="marquee relative flex flex-col gap-4 overflow-hidden focus-visible:-outline-offset-2"
    >
      <Row reviews={reviews.slice(0, half)} stars={dict.a11y.stars} />
      <Row reviews={reviews.slice(half)} stars={dict.a11y.stars} reverse />
    </div>
  );
}
