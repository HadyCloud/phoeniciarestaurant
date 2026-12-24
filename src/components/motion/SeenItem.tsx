"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";

/** A list item that gets `data-seen` once a good part of it is on screen; the style sheet does the moving. */
export function SeenItem(props: ComponentProps<"li">) {
  const ref = useRef<HTMLLIElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setSeen(true);
        io.disconnect();
      },
      { threshold: 0.45 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <li ref={ref} data-seen={seen || undefined} {...props} />;
}
