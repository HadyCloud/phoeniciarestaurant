"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/format";
import { useReduced } from "@/lib/motion";

/** One cut of a film: `${src}-${size}.webm` and `.mp4`, smallest size first. */
export type Cut = { src: string; sizes: readonly number[] };
type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/** The larger file only for wide screens on a decent network; no film at all on data saver or 2G. */
export function pickFile(cut: Cut, width: number, network: NetworkInfo | undefined): string | null {
  if (network?.saveData || /2g$/.test(network?.effectiveType ?? "")) return null;
  const large = width > 1280 && network?.effectiveType !== "3g";
  return `${cut.src}-${large ? cut.sizes.at(-1) : cut.sizes[0]}`;
}

const whenIdle = (fn: () => void) => {
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(fn, { timeout: 2500 });
  else setTimeout(fn, 600);
};

/**
 * Silent looping film laid over its poster. Nothing loads before the page has finished loading and the film is
 * close to the screen; it fades in once it really plays, pauses off-screen and in hidden tabs, and is never
 * rendered when the visitor asked for less motion. If the browser refuses to play it, the poster stays.
 */
export function FilmLoop({
  wide,
  narrow,
  narrowWhen,
  testId,
  className,
}: {
  wide: Cut;
  narrow: Cut;
  /** Media query that selects the narrow cut. */
  narrowWhen: string;
  testId: string;
  className?: string;
}) {
  const reduce = useReduced();
  const holder = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [file, setFile] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = holder.current;
    if (!el || reduce !== false) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = () => whenIdle(() => setNear(true));
        if (document.readyState === "complete") start();
        else window.addEventListener("load", start, { once: true });
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  useEffect(() => {
    if (!near) return;
    const media = window.matchMedia(narrowWhen);
    const choose = () => {
      const { connection } = navigator as Navigator & { connection?: NetworkInfo };
      setFile(pickFile(media.matches ? narrow : wide, window.innerWidth, connection));
    };
    choose();
    media.addEventListener("change", choose);
    return () => media.removeEventListener("change", choose);
  }, [near, narrow, wide, narrowWhen]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: `reduce` removes the video and brings a new one back
  useEffect(() => {
    const el = video.current;
    if (!el || !file) return;
    let inView = true;
    // React doesn't always write `muted` to the element; iOS refuses to play on its own without it.
    el.muted = true;
    el.defaultMuted = true;
    const sync = () => {
      if (inView && !document.hidden) el.play().catch(() => setPlaying(false));
      else el.pause();
    };
    // Blocked at first (iOS low power mode)? Try again on the first touch.
    const retry = () => {
      if (el.paused) sync();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? false;
        sync();
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    const events = ["touchstart", "pointerdown"] as const;
    for (const e of events) window.addEventListener(e, retry, { passive: true });
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      for (const e of events) window.removeEventListener(e, retry);
      setPlaying(false);
    };
  }, [file, reduce]);

  return (
    <div ref={holder} aria-hidden="true" className="absolute inset-0">
      {reduce === false && file && (
        <video
          key={file}
          ref={video}
          data-testid={testId}
          data-playing={playing}
          className={cn(
            "h-full w-full object-cover transition-opacity duration-700 ease-house",
            playing ? "opacity-100" : "opacity-0",
            className,
          )}
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => setPlaying(true)}
        >
          <source src={`${file}.webm`} type="video/webm" />
          <source src={`${file}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
