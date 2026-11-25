"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Scroll-reveal wrapper.
 *
 * Chosen over an animation library on purpose: this is well under 1 KB of
 * client code instead of ~35 KB gzipped, and it degrades safely.
 *
 *  - Server-rendered markup is fully visible. If JavaScript never runs,
 *    nothing is hidden, so content is always readable and always crawlable.
 *  - The reveal is driven entirely through a `data-reveal` attribute and CSS.
 *    No React state is involved, so revealing an element costs zero
 *    re-renders. The browser just transitions two compositor-friendly
 *    properties.
 *  - Elements already in the viewport on first paint are never hidden, so we
 *    never animate something the user is already looking at.
 *  - Each element stops being observed once shown.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  /** Stagger, in milliseconds. */
  delay?: number;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Respect the OS preference, and bail out where the API is unavailable.
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    // Already on screen? Leave it alone.
    if (node.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    node.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "shown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn("reveal", className)}
      style={
        delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined
      }
    >
      {children}
    </Tag>
  );
}
