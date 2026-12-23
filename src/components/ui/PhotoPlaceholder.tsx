import { cn } from "@/lib/format";

/** Tonal block for a photo still to come: every use has a line in docs/PHOTO_REQUEST.md. */
export function PhotoPlaceholder({ label, className }: { label: string; className?: string | undefined }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "theme-charbon papier-noir relative flex items-end overflow-hidden bg-surface p-5",
        className,
      )}
    >
      <span aria-hidden="true" className="absolute inset-4 border border-rule" />
      <span className="label relative p-2 text-muted">Photo · {label}</span>
    </div>
  );
}
