import type { DishPhoto } from "@/content/menu-schema";
import { cn } from "@/lib/format";
import { fallbackSrc, getImage, objectPosition, squareSrcSet, srcSet } from "@/lib/media";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

type Props = {
  /** Id of one of the site's own photos, or the files of a photo sent by the restaurateur. */
  photo: DishPhoto | undefined;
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
export function Picture({
  photo,
  alt,
  sizes,
  className,
  imgClassName,
  priority,
  square,
  placeholder,
}: Props) {
  const shared = {
    loading: priority ? "eager" : "lazy",
    fetchPriority: priority ? "high" : "auto",
    decoding: priority ? "sync" : "async",
    className: cn("h-full w-full object-cover", imgClassName),
  } as const;
  if (typeof photo === "object")
    return (
      <picture className={cn("block overflow-hidden bg-card", className)}>
        <img src={square ? photo.small : photo.large} alt={alt} {...shared} />
      </picture>
    );
  const img = photo ? getImage(photo) : null;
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
        {...shared}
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
