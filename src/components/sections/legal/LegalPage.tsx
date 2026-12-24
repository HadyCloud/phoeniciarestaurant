import type { ReactNode } from "react";
import { Emphasis } from "@/components/ui/Emphasis";
import { Arcade } from "@/components/ui/Ornament";
import { site, telHref } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { fill } from "@/lib/format";

const link =
  "inline-flex items-center underline max-lg:min-h-11 decoration-ornament underline-offset-4 transition-colors duration-500 hover:text-accent";

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-10 gap-y-6 border-rule border-b py-10 last:border-b-0 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:py-14"
    >
      <h2 id={id} className="display text-title">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Facts({ rows }: { rows: readonly (readonly [label: string, value: ReactNode])[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt className="label mb-1 text-accent">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const ltr = (text: string) => (
  <span dir="ltr" className="inline-block rtl:text-end">
    {text}
  </span>
);

const phone = (href: string, display: string) => (
  <a dir="ltr" href={href} className={`tabular whitespace-nowrap ${link}`}>
    {display}
  </a>
);

/** Who publishes the site, who hosts it, and what it does with the visitor's data. Every fact comes from site.legal. */
export function LegalPage({ dict }: { dict: Dictionary }) {
  const t = dict.legal;
  const { legal, address } = site;
  const capital = new Intl.NumberFormat(dict.lang === "fr" ? "fr-FR" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(legal.capital);

  return (
    <>
      <header className="theme-charbon papier-noir bg-surface pt-[calc(var(--header-h)+clamp(1.75rem,5vh,3.5rem))] pb-14 text-fg lg:pb-20">
        <div className="container-x">
          <h1 className="display text-headline">
            <span className="block overflow-hidden pb-[0.14em] rtl:pb-[0.4em]">
              <span className="rise">
                <Emphasis text={t.title} />
              </span>
            </span>
          </h1>
        </div>
      </header>
      <div className="theme-paper relative bg-surface pb-16 text-fg lg:pb-24">
        <Arcade className="absolute inset-x-0 bottom-full text-paper" />
        <div className="container-x">
          <Block id="editeur" title={t.publisher}>
            <Facts
              rows={[
                [
                  t.company,
                  <>
                    <bdi>{legal.company}</bdi>
                    <br />
                    {fill(t.companyLine, { form: legal.form, capital })}
                  </>,
                ],
                [
                  t.seat,
                  <>
                    {ltr(address.street)}
                    <br />
                    {ltr(`${address.postalCode} ${address.city}`)}
                  </>,
                ],
                [t.register, ltr(legal.rcs)],
                [t.vat, ltr(legal.vat)],
                [t.director, legal.publisher ?? t.directorDefault],
                [dict.info.phone, phone(telHref(), site.phone.display)],
              ]}
            />
          </Block>
          <Block id="hebergeur" title={t.host}>
            <Facts
              rows={[
                [t.hostName, ltr(legal.host.name)],
                [dict.info.address, ltr(legal.host.address)],
                [dict.info.phone, phone(`tel:${legal.host.phone.value}`, legal.host.phone.display)],
              ]}
            />
          </Block>
          <Block id="donnees" title={t.data}>
            <div className="flex max-w-[60ch] flex-col gap-3">
              {t.dataTexts.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </Block>
        </div>
      </div>
    </>
  );
}
