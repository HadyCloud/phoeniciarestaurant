import { ServiceStatus } from "@/components/layout/ServiceStatus";
import { ImageReveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Arrow } from "@/components/ui/icons";
import { Picture } from "@/components/ui/Picture";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { bookingFormUrl, site, telHref } from "@/config/site";
import { photoById } from "@/content/photos";
import type { Dictionary, Lang } from "@/i18n";
import { ReservationFrame } from "./ReservationFrame";
import { TodayHours } from "./TodayHours";

/** Colours handed to the booking form so it blends into its card. */
const LOOK = { accent: "16120e", bg: "ebe1cd", fg: "16120e", radius: "0", font: "Josefin Sans" };

/** Booking by phone: the number, whether they are open, today's hours. */
function ByPhone({ dict }: { dict: Dictionary }) {
  return (
    <div className="mt-5 flex flex-col items-start">
      <a
        dir="ltr"
        href={telHref()}
        aria-label={`${dict.a11y.call}, ${site.phone.display}`}
        data-testid="reserve-phone"
        className="display tabular inline-flex min-h-11 items-center whitespace-nowrap text-title underline decoration-1 decoration-ornament underline-offset-[0.2em] transition-colors duration-500 hover:text-accent"
      >
        {site.phone.display}
      </a>
      <ServiceStatus dict={dict} variant="line" className="mt-4" />
      <TodayHours dict={dict} className="mt-2" />
    </div>
  );
}

export function Reservation({ dict }: { dict: Dictionary }) {
  const lang = dict.lang as Lang;
  const r = dict.reservation;
  const form = bookingFormUrl();
  const { uberEats } = site.delivery;
  return (
    <section id="reserver" aria-labelledby="reserver-title" className="theme-paper band bg-surface text-fg">
      <div className="container-x grid items-center gap-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <SectionTitle
            id="reserver-title"
            eyebrow={r.eyebrow}
            title={form ? r.platformTitle : r.title}
            lead={form ? r.platformLead : undefined}
          />
          {!form && <ByPhone dict={dict} />}
          {uberEats && (
            <ButtonLink href={uberEats} variant="underline" className="mt-4" testId="uber-eats">
              {r.delivery} <Arrow />
            </ButtonLink>
          )}
        </div>
        {form ? (
          <div className="rounded-[1.5rem] bg-card p-3 sm:p-6">
            <ReservationFrame
              src={`${form}?${new URLSearchParams({ embed: "1", lang, ...LOOK })}`}
              origin={new URL(form).origin}
              title={r.frameTitle}
            />
          </div>
        ) : (
          <ImageReveal className="aspect-[4/3] rounded-[1.5rem] lg:aspect-[3/2] lg:rounded-[2rem]">
            <Picture
              photo="comptoir"
              alt={photoById("comptoir")?.alt[lang] ?? ""}
              sizes="(min-width: 1400px) 520px, (min-width: 1024px) 38vw, 92vw"
              className="h-full w-full"
            />
          </ImageReveal>
        )}
      </div>
    </section>
  );
}
