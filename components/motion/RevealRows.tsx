"use client";

import { useEffect, useRef } from "react";

/**
 * A list whose rows animate in as they scroll into view (CoolCare "Everything
 * your fleet needs"). Each direct child gets `is-in` once a fifth of it is
 * visible, and keeps it. The motion itself is CSS (`.reveal-rows` in
 * globals.css): the photo opens like a widening window while it settles from
 * a slight zoom, then the number, title and text rise in turn. Visitors who
 * ask for reduced motion, and pages without JavaScript, see the rows at rest.
 */
export function RevealRows({
  as: Tag = "ol",
  className,
  children,
}: {
  as?: "ol" | "ul" | "div";
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const rows = Array.from(list.children) as HTMLElement[];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rows.forEach((row) => row.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref as React.Ref<never>} className={`reveal-rows ${className ?? ""}`}>
      {children}
    </Tag>
  );
}
