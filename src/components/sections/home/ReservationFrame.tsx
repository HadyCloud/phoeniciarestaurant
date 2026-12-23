"use client";

import { useEffect, useRef } from "react";

/** Booking form of the reservations platform, as tall as its content (it sends "resa:height"). */
export function ReservationFrame({ src, origin, title }: { src: string; origin: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== origin || e.source !== frame.contentWindow) return;
      const data = e.data as { type?: string; height?: unknown } | null;
      if (data?.type === "resa:height" && typeof data.height === "number") {
        frame.style.height = `${Math.ceil(data.height)}px`;
        frame.style.minHeight = "0";
      } else if (data?.type === "resa:sent" && frame.getBoundingClientRect().top < 0) {
        frame.scrollIntoView({ block: "start" }); // the confirmation is much shorter than the form
      }
    };
    window.addEventListener("message", onMessage);
    frame.src = src; // not in the HTML: a height sent before the page listens would be lost
    return () => window.removeEventListener("message", onMessage);
  }, [src, origin]);

  return (
    <iframe
      ref={ref}
      title={title}
      loading="lazy"
      className="block min-h-[36rem] w-full border-0 bg-transparent"
      style={{ colorScheme: "light" }}
    />
  );
}
