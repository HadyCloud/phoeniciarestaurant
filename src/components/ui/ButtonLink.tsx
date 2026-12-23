import type { ReactNode } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { cn } from "@/lib/format";

type Variant = "fill" | "outline" | "underline";

const base =
  "group/btn label relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden transition-colors duration-500 ease-house";

// Colours come from the surrounding band (theme-paper, theme-charbon…), so one button works on every background.
const variants: Record<Variant, string> = {
  fill: "border border-fg bg-fg px-6 text-surface hover:text-fg focus-visible:text-fg",
  outline: "border border-fg/50 px-6 text-fg hover:text-surface focus-visible:text-surface",
  underline: "text-fg",
};

/** The fill rises from the bottom on hover; the underline redraws itself. */
function Fill({ variant }: { variant: Variant }) {
  if (variant === "underline") {
    return (
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-2.5 h-px bg-current opacity-60 transition-[scale,opacity] duration-500 ease-house group-hover/btn:opacity-100 ltr:origin-right rtl:origin-left group-hover/btn:scale-x-[0.72]"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-house group-hover/btn:scale-y-100 group-focus-visible/btn:scale-y-100",
        variant === "fill" ? "bg-surface" : "bg-fg",
      )}
    />
  );
}

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
  testId?: string;
};

/** A link that looks like a button. Web links open in a new tab; tel: and same-site links stay here. */
export function ButtonLink({ href, children, variant = "fill", className, ariaLabel, testId }: Props) {
  const common = {
    className: cn(base, variants[variant], className),
    "aria-label": ariaLabel,
    "data-testid": testId,
  };
  const content = (
    <>
      <Fill variant={variant} />
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
    </>
  );
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...common}>
        {content}
      </a>
    );
  }
  if (href.startsWith("tel:")) {
    return (
      <a href={href} {...common}>
        {content}
      </a>
    );
  }
  return (
    <TransitionLink href={href} {...common}>
      {content}
    </TransitionLink>
  );
}
