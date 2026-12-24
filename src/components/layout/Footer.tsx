import { Fragment } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Instagram } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { Arcade } from "@/components/ui/Ornament";
import { site } from "@/config/site";
import { type Dictionary, routes } from "@/i18n";
import { LangToggle } from "./LangToggle";
import { MotionToggle } from "./MotionToggle";

/** The darkest band: logo, sister house, languages, Instagram, and the legal notice in small print. */
export function Footer({ dict }: { dict: Dictionary }) {
  const f = dict.footer;
  const { legal, sister, social, address } = site;
  const company = [
    `${legal.company}, ${legal.form}${legal.capital ? ` ${f.capital} ${legal.capital}` : ""}`,
    legal.rcs,
    legal.vat && `${f.vat} ${legal.vat}`,
    legal.publisher && `${f.publisher} ${legal.publisher}`,
    `${f.host} ${legal.host.name}, ${legal.host.address}`,
  ].filter(Boolean);
  return (
    <footer className="theme-nuit papier-noir relative bg-surface text-fg">
      <Arcade className="absolute inset-x-0 bottom-full -mb-px text-charbon-deep" />
      <div className="container-x pt-14 pb-8 lg:pt-20">
        <div className="flex flex-col items-start gap-10 sm:flex-row sm:items-end sm:justify-between">
          <TransitionLink href={routes.home} aria-label={dict.a11y.home}>
            <Logo metal className="w-[13.5rem] lg:w-[16rem]" />
          </TransitionLink>
          <div className="flex flex-col gap-3 sm:items-end">
            <div className="flex items-center gap-4">
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 transition-colors duration-500 hover:text-accent"
                aria-label={`Instagram, ${social.instagramHandle}, ${dict.a11y.newTab}`}
              >
                <Instagram />
                <span dir="ltr">{social.instagramHandle}</span>
              </a>
            </div>
            <div className="-ms-3.5 flex sm:ms-0 sm:-me-3.5">
              <LangToggle dict={dict} />
            </div>
          </div>
        </div>

        <p className="mt-10 border-rule border-t pt-6">
          {f.sister}{" "}
          <a
            href={sister.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${sister.name}, ${dict.a11y.newTab}`}
            className="underline decoration-ornament underline-offset-4 transition-colors duration-500 hover:text-accent"
          >
            {sister.name}
          </a>
          {dict.lang === "ar" ? "، " : ", "}
          <span dir="ltr" className="inline-block">
            {sister.street}, {sister.city}
          </span>
        </p>

        <div className="mt-6 flex flex-col gap-1 text-[0.9375rem] text-muted">
          <p>
            {company.map((part, i) => (
              <Fragment key={part}>
                {i > 0 && " · "}
                <bdi>{part}</bdi>
              </Fragment>
            ))}
          </p>
          <p>
            {f.noTrackers} {f.map}.
          </p>
          <p>
            <MotionToggle pause={f.pause} play={f.play} />
          </p>
        </div>
        <p className="label mt-6 text-muted">
          <bdi dir="ltr">
            © {new Date().getFullYear()} {site.name} · {address.city}
          </bdi>
        </p>
      </div>
    </footer>
  );
}
