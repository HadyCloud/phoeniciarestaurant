import type { ReactNode } from "react";
import { HoursTable } from "@/components/layout/HoursTable";
import { ServiceStatus } from "@/components/layout/ServiceStatus";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Arrow } from "@/components/ui/icons";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site, telHref } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/format";
import { MapPlan } from "./MapPlan";

function Row({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex-1 border-rule border-b py-4 last:border-b-0", className)}>
      <h3 className="label mb-1 text-accent">{label}</h3>
      {children}
    </div>
  );
}

const link =
  "underline decoration-ornament underline-offset-4 transition-colors duration-500 hover:text-accent inline-flex items-center max-lg:min-h-11";

/** "Nous trouver": the map, then the visit card with everything needed to come, call or order. */
export function Info({ dict }: { dict: Dictionary }) {
  const i = dict.info;
  const { address, phone, social, delivery, google } = site;
  return (
    <section
      id="infos"
      aria-labelledby="infos-title"
      className="theme-sable band bg-surface pb-[calc(var(--band)+1.5rem)] text-fg"
    >
      <div className="container-x">
        <SectionTitle id="infos-title" eyebrow={i.eyebrow} title={i.title} />
        <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-7">
          <MapPlan dict={dict} />
          <div className="@container rounded-[1.5rem] bg-card p-5 sm:p-8 lg:rounded-[2rem] lg:p-9">
            <div className="grid gap-x-9 gap-y-4 @min-[38rem]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="-mt-4 flex flex-col">
                <Row label={i.phone}>
                  <a
                    dir="ltr"
                    href={telHref()}
                    aria-label={`${dict.a11y.call}, ${phone.display}`}
                    data-testid="info-phone"
                    className="display tabular inline-flex min-h-11 items-center whitespace-nowrap text-[clamp(2rem,2.9vw,2.6rem)] leading-none transition-colors duration-500 hover:text-accent"
                  >
                    {phone.display}
                  </a>
                </Row>
                <Row label={i.address}>
                  <address dir="ltr" className="not-italic leading-snug rtl:text-end">
                    {address.street}
                    <br />
                    {address.postalCode} {address.city}
                    {address.transport && (
                      <>
                        <br />
                        {address.transport.value}
                      </>
                    )}
                  </address>
                </Row>
                <Row label={i.instagram}>
                  <a
                    dir="ltr"
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram, ${social.instagramHandle}, ${dict.a11y.newTab}`}
                    className={link}
                  >
                    {social.instagramHandle}
                  </a>
                </Row>
                {delivery.uberEats && (
                  <Row label={i.delivery}>
                    <a
                      dir="ltr"
                      href={delivery.uberEats}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Uber Eats, ${dict.a11y.newTab}`}
                      className={link}
                    >
                      Uber Eats
                    </a>
                  </Row>
                )}
              </div>
              <div className="@max-[38rem]:border-rule @max-[38rem]:border-t @max-[38rem]:pt-4">
                <h3 className="label mb-1 text-accent">{i.hours}</h3>
                <ServiceStatus dict={dict} variant="line" className="mt-2 mb-2" />
                <HoursTable dict={dict} />
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-x-8 gap-y-3 border-rule border-t pt-6 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink href={google.directionsUrl} testId="directions">
                {i.directions} <Arrow />
              </ButtonLink>
              <ButtonLink href={google.mapsUrl} variant="underline" className="max-sm:self-start">
                {i.google} <Arrow />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
