"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow, Pin } from "@/components/ui/icons";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n";

const GIVE_UP = 9000;

function embedUrl(): string {
  const { lat, lng } = site.address.geo;
  const box = [lng - 0.0052, lat - 0.0031, lng + 0.0052, lat + 0.0031].map((n) => n.toFixed(5));
  return `https://www.openstreetmap.org/export/embed.html?${new URLSearchParams({
    bbox: box.join(","),
    layer: "mapnik",
    marker: `${lat},${lng}`,
  })}`;
}

/**
 * OpenStreetMap, tinted to the palette. Nothing is asked from their servers until the visitor comes within 600 px.
 * If they cannot be reached, or the map has not arrived after nine seconds, the address and the directions button
 * take its place. A blocked frame still fires "load", on the browser's own error page: hence the question asked first.
 * The bottom edge stays free: the credit to OpenStreetMap is there.
 */
export function MapPlan({ dict }: { dict: Dictionary }) {
  const frame = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const state = failed ? "failed" : loaded ? "ready" : near ? "loading" : "far";
  const { street, postalCode, city } = site.address;

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        setNear(true);
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const left = new AbortController();
    fetch(embedUrl(), { mode: "no-cors", credentials: "omit", signal: left.signal }).catch(() => {
      if (!left.signal.aborted) setFailed(true);
    });
    return () => left.abort();
  }, [near]);

  useEffect(() => {
    if (!near || loaded) return;
    const t = window.setTimeout(() => setFailed(true), GIVE_UP);
    return () => window.clearTimeout(t);
  }, [near, loaded]);

  return (
    <div
      ref={frame}
      data-testid="map"
      data-state={state}
      className="relative min-h-[17rem] overflow-hidden rounded-[1.5rem] border-[3px] border-ornament bg-card sm:min-h-[22rem] lg:h-full lg:rounded-[2rem]"
    >
      {(state === "loading" || state === "ready") && (
        // biome-ignore lint/a11y/useIframeTitle: named by aria-label, a title would show as a tooltip over the map
        <iframe
          src={embedUrl()}
          aria-label={dict.info.map}
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setLoaded(true)}
          className="absolute inset-0 h-full w-full border-0 [filter:sepia(0.18)_saturate(0.9)]"
        />
      )}
      {state === "failed" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <Pin className="size-9 text-accent" />
          <p dir="ltr" className="display text-title">
            {street}
          </p>
          <p dir="ltr" className="text-muted">
            {postalCode} {city}
          </p>
          <a
            href={site.google.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${dict.info.directions}, ${street}, ${dict.a11y.newTab}`}
            className="label mt-2 inline-flex min-h-11 items-center gap-2.5 bg-fg px-5 text-surface"
          >
            {dict.info.directions} <Arrow />
          </a>
        </div>
      ) : (
        <a
          dir="ltr"
          href={site.google.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${dict.info.directions}, ${street}, ${dict.a11y.newTab}`}
          className="label absolute top-4 left-4 inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-paper px-5 text-charbon"
        >
          <Pin className="size-4 text-accent" />
          {street}
        </a>
      )}
    </div>
  );
}
