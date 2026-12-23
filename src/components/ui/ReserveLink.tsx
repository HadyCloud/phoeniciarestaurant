import { bookingFormUrl, telHref } from "@/config/site";
import { type Dictionary, routes } from "@/i18n";
import { cn } from "@/lib/format";
import { ButtonLink } from "./ButtonLink";

/**
 * "Réserver": while bookings are taken by phone, a tap on a phone calls straight away; on a computer it leads to
 * the section with the number and the opening times. With the online form, it always leads to the form.
 */
export function ReserveLink({
  dict,
  label,
  className,
  testId,
}: {
  dict: Dictionary;
  label: string;
  className?: string;
  testId: string;
}) {
  const section = `${routes.home}#reserver`;
  if (bookingFormUrl()) {
    return (
      <ButtonLink href={section} className={cn("inline-flex", className)} testId={testId}>
        {label}
      </ButtonLink>
    );
  }
  return (
    <>
      <ButtonLink
        href={telHref()}
        className={cn("lg:hidden", className)}
        ariaLabel={`${label}, ${dict.a11y.call}`}
        testId={`${testId}-call`}
      >
        {label}
      </ButtonLink>
      <ButtonLink href={section} className={cn("max-lg:hidden", className)} testId={testId}>
        {label}
      </ButtonLink>
    </>
  );
}
