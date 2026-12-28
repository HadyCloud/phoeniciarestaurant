"use client";

import { useLenis } from "lenis/react";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Arrow, Close } from "@/components/ui/icons";
import { cn } from "@/lib/format";

export type Slide = {
  id: string;
  name: ReactNode;
  price: ReactNode;
  alt: string;
  src: string;
  /** What is known of our own photos only. One sent by the restaurateur comes in any shape. */
  ours?: { avif: string; webp: string; lqip: string; w: number; h: number };
};
type Labels = { viewer: string; close: string; previous: string; next: string };

const ViewerContext = createContext<(id: string) => void>(() => {});

/** One viewer for every dish photo of the page: it opens on the dish clicked and goes through all of them. */
export function MenuViewer({
  slides,
  labels,
  children,
}: {
  slides: Slide[];
  labels: Labels;
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const open = useCallback((id: string) => setIndex(slides.findIndex((s) => s.id === id)), [slides]);
  return (
    <ViewerContext value={open}>
      {children}
      {index !== null && index >= 0 && (
        <Viewer
          slides={slides}
          labels={labels}
          index={index}
          onIndex={setIndex}
          onClose={() => setIndex(null)}
        />
      )}
    </ViewerContext>
  );
}

/** The thumbnail that opens the viewer. */
export function PhotoButton({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className: string;
  children: ReactNode;
}) {
  const open = useContext(ViewerContext);
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={label}
      onClick={() => open(id)}
      className={className}
    >
      {children}
    </button>
  );
}

/** Native <dialog>: the focus trap, Esc and the return of the focus to the thumbnail come from the browser. */
function Viewer({
  slides,
  labels,
  index,
  onIndex,
  onClose,
}: {
  slides: Slide[];
  labels: Labels;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | null>(null);
  const lenis = useLenis();
  const slide = slides[index];
  const step = (by: number) => onIndex((index + by + slides.length) % slides.length);
  /** Left and right swap in Arabic. */
  const toward = (right: boolean) => step(right === (document.documentElement.dir !== "rtl") ? 1 : -1);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  // The page behind stays still, with Lenis or without.
  useEffect(() => {
    const { style } = document.documentElement;
    const before = style.overflow;
    lenis?.stop();
    style.overflow = "hidden";
    return () => {
      style.overflow = before;
      lenis?.start();
    };
  }, [lenis]);

  if (!slide) return null;
  const { ours } = slide;
  const round =
    "grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-rule text-fg transition-colors duration-500 hover:bg-fg hover:text-surface";
  return (
    <dialog
      ref={ref}
      aria-label={labels.viewer}
      data-lenis-prevent
      data-testid="viewer"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") toward(true);
        else if (e.key === "ArrowLeft") toward(false);
      }}
      className="theme-nuit m-0 h-dvh max-h-none w-dvw max-w-none flex-col items-center justify-center gap-5 bg-surface p-4 text-fg open:flex sm:p-8"
    >
      <button
        type="button"
        onClick={() => ref.current?.close()}
        aria-label={labels.close}
        className={`${round} absolute end-4 top-4 z-10 sm:end-8 sm:top-8`}
      >
        <Close />
      </button>
      <picture
        key={slide.id}
        onPointerDown={(e) => {
          swipe.current = e.clientX;
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - (swipe.current ?? e.clientX);
          swipe.current = null;
          if (Math.abs(dx) > 48) toward(dx < 0);
        }}
        className={cn(
          "fade-in flex w-[min(100%,calc((100dvh-13rem)*1.25),68rem)] touch-pan-y select-none items-center justify-center",
          // On a computer, a photo of any shape keeps the frame of the others: the arrows do not move.
          !ours && "lg:aspect-[5/4] lg:min-h-0",
        )}
      >
        {ours && (
          <>
            <source type="image/avif" srcSet={ours.avif} sizes="(min-width: 1088px) 1088px, 100vw" />
            <source type="image/webp" srcSet={ours.webp} sizes="(min-width: 1088px) 1088px, 100vw" />
          </>
        )}
        <img
          src={slide.src}
          alt={slide.alt}
          width={ours?.w}
          height={ours?.h}
          draggable={false}
          className={cn(
            "rounded-[1.25rem] bg-cover object-cover sm:rounded-[1.75rem]",
            ours ? "w-full" : "max-h-[calc(100dvh-13rem)] max-w-full lg:max-h-full",
          )}
          style={ours && { aspectRatio: `${ours.w} / ${ours.h}`, backgroundImage: `url(${ours.lqip})` }}
        />
      </picture>
      <div className="flex w-[min(100%,calc((100dvh-13rem)*1.25),68rem)] items-center justify-between gap-4">
        <button type="button" onClick={() => step(-1)} aria-label={labels.previous} className={round}>
          <Arrow className="rotate-180" />
        </button>
        <p aria-live="polite" className="text-center">
          <span className="display block text-title">
            {slide.name}{" "}
            <span className="text-accent max-sm:block">
              <span className="max-sm:hidden">· </span>
              {slide.price}
            </span>
          </span>
          <span className="label tabular mt-1 block text-muted" dir="ltr">
            {index + 1}/{slides.length}
          </span>
        </p>
        <button type="button" onClick={() => step(1)} aria-label={labels.next} className={round}>
          <Arrow />
        </button>
      </div>
    </dialog>
  );
}
