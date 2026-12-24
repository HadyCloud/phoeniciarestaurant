import { TransitionLink } from "@/components/motion/TransitionLink";
import { Instagram } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { Arcade } from "@/components/ui/Ornament";
import { site } from "@/config/site";
import { type Dictionary, routes } from "@/i18n";
import { LangToggle } from "./LangToggle";

/** The darkest band: logo, sister house and year on one side, Instagram and languages on the other. */
export function Footer({ dict }: { dict: Dictionary }) {
  const { sister, social, address } = site;
  return (
    <footer className="theme-nuit papier-noir relative bg-surface text-fg">
      <Arcade className="papier-noir absolute inset-x-0 bottom-full text-charbon-deep" />
      <div className="container-x pt-14 pb-10 lg:pt-20 lg:pb-12">
        <div className="grid border-rule border-b pb-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-x-10">
          <TransitionLink
            href={routes.home}
            aria-label={dict.a11y.home}
            className="mb-7 justify-self-start sm:col-span-2 sm:mb-5"
          >
            <Logo metal className="w-[13.5rem] lg:w-[16rem]" />
          </TransitionLink>
          <p>
            {dict.footer.sister}{" "}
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
          <p className="label mt-2.5 mb-6 flex flex-wrap gap-x-6 text-muted sm:my-0">
            <bdi dir="ltr" className="py-1.5">
              © {new Date().getFullYear()} {site.name} · {address.city}
            </bdi>
            <TransitionLink
              href={routes.legal}
              className="py-1.5 transition-colors duration-500 hover:text-accent"
              data-testid="legal-link"
            >
              {dict.legal.link}
            </TransitionLink>
          </p>
          <a
            href={social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2.5 justify-self-start transition-colors duration-500 hover:text-accent sm:col-start-2 sm:row-start-2 sm:justify-self-end"
            aria-label={`Instagram, ${social.instagramHandle}, ${dict.a11y.newTab}`}
          >
            <Instagram />
            <span dir="ltr">{social.instagramHandle}</span>
          </a>
          <div className="-ms-3.5 flex sm:col-start-2 sm:row-start-3 sm:ms-0 sm:-me-3.5 sm:justify-self-end">
            <LangToggle dict={dict} />
          </div>
        </div>
      </div>
    </footer>
  );
}
