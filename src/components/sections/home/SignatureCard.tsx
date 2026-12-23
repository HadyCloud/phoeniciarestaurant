import { ImageReveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Picture } from "@/components/ui/Picture";

export type Dish = {
  id: string;
  href: string;
  name: string;
  description: string;
  /** Already formatted. */
  price: string;
  photo: string;
  alt: string;
};

/** Phones and tablets: a 4:5 photo under its outlined number, then name, price and ingredients. */
export function SignatureCard({ dish, index }: { dish: Dish; index: number }) {
  return (
    <li
      className="relative w-[72vw] max-w-[21rem] shrink-0 snap-start pt-[calc(var(--num)*0.72)]"
      data-testid="signature-card"
    >
      <span
        aria-hidden="true"
        className="index-outline pointer-events-none absolute start-[-0.03em] top-0 z-10 text-[length:var(--num)]"
      >
        0{index + 1}
      </span>
      <TransitionLink href={dish.href} className="block">
        <ImageReveal className="aspect-[4/5] w-full rounded-[1.25rem]">
          <Picture
            id={dish.photo}
            alt={dish.alt}
            placeholder={dish.name}
            sizes="(min-width: 640px) 336px, 72vw"
            className="h-full w-full"
          />
        </ImageReveal>
        <span className="mt-4 flex items-baseline justify-between gap-4">
          <span className="display text-title">{dish.name}</span>
          <span className="display tabular whitespace-nowrap text-accent text-dish">{dish.price}</span>
        </span>
        <span className="mt-1.5 block text-muted">{dish.description}</span>
      </TransitionLink>
    </li>
  );
}
