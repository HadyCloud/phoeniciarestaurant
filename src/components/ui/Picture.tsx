import { cn } from "@/lib/format";
import { fallbackSrc, getImage, objectPosition, squareSrcSet, srcSet } from "@/lib/media";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

type Props = {
  id: string | undefined;
  /** Empty when the text right next to the photo already says it. */
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** The square crop made for the menu thumbnails. */
  square?: boolean;
  /** Caption of the tonal block shown when the photo is missing. */
  placeholder?: string;
};

/** Pre-processed AVIF/WebP set with a blurred preview behind it and intrinsic dimensions (no layout shift). */
export function Picture({ id, alt, sizes, className, imgClassName, priority, square, placeholder }: Props) {
  const img = id ? getImage(id) : null;
  if (!img) return <PhotoPlaceholder label={placeholder ?? alt} className={className} />;
  const position = square ? "50% 50%" : objectPosition(img);
  return (
    <picture className={cn("block overflow-hidden bg-card", className)}>
      <source
        type="image/avif"
        srcSet={square ? squareSrcSet(img.id, "avif") : srcSet(img, "avif")}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={square ? squareSrcSet(img.id, "webp") : srcSet(img, "webp")}
        sizes={sizes}
      />
      <img
        src={square ? `/images/${img.id}-sq-320.webp` : fallbackSrc(img)}
        alt={alt}
        width={square ? 480 : img.w}
        height={square ? 480 : img.h}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={cn("h-full w-full object-cover", imgClassName)}
        style={{
          objectPosition: position,
          backgroundImage: `url(${img.lqip})`,
          backgroundSize: "cover",
          backgroundPosition: position,
        }}
      />
    </picture>
  );
}
