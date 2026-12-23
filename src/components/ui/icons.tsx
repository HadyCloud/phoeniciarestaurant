import { cn } from "@/lib/format";

type Props = { className?: string };
const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
} as const;

/** Points forward in both directions: flipped in Arabic. */
export function Arrow({ className }: Props) {
  return (
    <svg
      aria-hidden="true"
      {...line}
      className={cn("inline-block size-[1.35em] shrink-0 rtl:-scale-x-100", className)}
    >
      <path d="M4 12h15M13.500 6.500 19 12l-5.500 5.500" />
    </svg>
  );
}

export function Phone({ className }: Props) {
  return (
    <svg aria-hidden="true" {...line} className={cn("size-5 shrink-0", className)}>
      <path d="M6.500 3.500h3l1.500 4-2 1.500a11 11 0 0 0 5.500 5.500l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200Z" />
    </svg>
  );
}

export function Pin({ className }: Props) {
  return (
    <svg aria-hidden="true" {...line} className={cn("size-5 shrink-0", className)}>
      <path d="M12 21s6.500-6.200 6.500-11.200A6.500 6.500 0 0 0 5.500 9.800C5.500 14.800 12 21 12 21Z" />
      <circle cx="12" cy="9.800" r="2.300" />
    </svg>
  );
}

export function Close({ className }: Props) {
  return (
    <svg aria-hidden="true" {...line} className={cn("size-5", className)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function Zoom({ className }: Props) {
  return (
    <svg aria-hidden="true" {...line} strokeWidth={2.2} className={cn("size-4", className)}>
      <circle cx="11" cy="11" r="6.500" />
      <path d="m20 20-4.200-4.200M11 8.500v5M8.500 11h5" />
    </svg>
  );
}

export function Instagram({ className }: Props) {
  return (
    <svg aria-hidden="true" {...line} className={cn("size-5", className)}>
      <rect x="3.500" y="3.500" width="17" height="17" rx="4.800" />
      <circle cx="12" cy="12" r="3.900" />
      <circle cx="16.900" cy="7.100" r="0.600" fill="currentColor" />
    </svg>
  );
}

const STAR =
  "M10 1.700l2.500 5.400 5.900.700-4.400 4 1.200 5.800L10 14.700l-5.200 2.900L6 11.800l-4.400-4 5.900-.700z";

/** Five stars, `rating` of them filled. Decorative: the parent carries the accessible text. */
export function Stars({ rating = 5, className }: Props & { rating?: number }) {
  return (
    <svg viewBox="0 0 108 20" aria-hidden="true" className={cn("h-[1em] w-auto fill-current", className)}>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={STAR} transform={`translate(${i * 22} 0)`} opacity={i < rating ? 1 : 0.28} />
      ))}
    </svg>
  );
}
