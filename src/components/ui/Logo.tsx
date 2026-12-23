import type { CSSProperties } from "react";
import { cn } from "@/lib/format";

/** Redrawn as vectors from the restaurant's current logo (docs/PHOTO_SOURCES.md). */
const VARIANTS = {
  /** Cedar, name and diamond line, as on the round badge. */
  full: { src: "/brand/logo.svg", w: 2096, h: 1245 },
  /** The name alone. */
  name: { src: "/brand/nom.svg", w: 2094, h: 280 },
  /** The cedar alone. */
  cedar: { src: "/brand/cedre.svg", w: 868, h: 728 },
} as const;

type Props = {
  variant?: keyof typeof VARIANTS;
  /** Gold of the original logo. Otherwise the drawing takes the text colour. */
  metal?: boolean;
  /** Accessible name. Omit when a visible or sr-only name sits next to it. */
  label?: string;
  className?: string;
  style?: CSSProperties;
};

/** The logo as a CSS mask: one cached SVG, tinted with `currentColor` or painted with the logo's own gold. */
export function Logo({ variant = "full", metal, label, className, style }: Props) {
  const v = VARIANTS[variant];
  const mask = `url(${v.src}) center / 100% 100% no-repeat`;
  const common = {
    className: cn("block", metal ? "or-metal" : "bg-current", className),
    style: { aspectRatio: `${v.w} / ${v.h}`, mask, WebkitMask: mask, ...style },
  };
  return label ? <span role="img" aria-label={label} {...common} /> : <span aria-hidden="true" {...common} />;
}

/** Header, footer and curtain: the cedar next to the name. */
export function LogoRow({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-[0.55em]", className)}>
      <Logo variant="cedar" metal className="h-[2.1em] w-auto shrink-0" />
      <Logo variant="name" className="h-[1em] w-auto shrink-0" />
    </span>
  );
}
