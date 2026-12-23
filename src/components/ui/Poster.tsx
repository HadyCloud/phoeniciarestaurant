import { cn } from "@/lib/format";

type Cut = { src: string; w: number; h: number };

/** First frame of a film, in its two cuts. Under the video, and alone when the video does not play. */
export function Poster({
  wide,
  narrow,
  narrowWhen,
  priority,
  className,
}: {
  wide: Cut;
  narrow: Cut;
  narrowWhen: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <picture>
      <source media={narrowWhen} type="image/avif" srcSet={`${narrow.src}.avif`} />
      <source media={narrowWhen} type="image/webp" srcSet={`${narrow.src}.webp`} />
      <source type="image/avif" srcSet={`${wide.src}.avif`} />
      <img
        src={`${wide.src}.webp`}
        alt=""
        width={wide.w}
        height={wide.h}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={cn("absolute inset-0 h-full w-full object-cover", className)}
      />
    </picture>
  );
}
