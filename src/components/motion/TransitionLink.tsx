"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { useCurtainNavigate } from "./Curtain";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

const clean = (path: string) => path.replace(/\/$/, "") || "/";

/** Internal link: the curtain between two pages, a smooth scroll within the same page. */
export function TransitionLink({ href, onClick, ...rest }: Props) {
  const navigate = useCurtainNavigate();
  const pathname = usePathname();
  const lenis = useLenis();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    e.preventDefault();
    if (clean(url.pathname) !== clean(pathname)) return navigate(url.pathname + url.search + url.hash);

    const target = url.hash ? document.getElementById(url.hash.slice(1)) : null;
    history.replaceState(null, "", url.pathname + url.hash);
    if (!target) {
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0 });
      return;
    }
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView();
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  };

  return <Link href={href} onClick={handle} {...rest} />;
}
