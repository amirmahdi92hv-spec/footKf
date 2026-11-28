"use client";
import { useEffect, useRef } from "react";
/** Fades/slides children in when scrolled into view. Content is fully visible when JS is off (class "rv" only applies under html.js). */
export function Reveal({ children, delay = 0, as: Tag = "div", className = "" }: { children: React.ReactNode; delay?: number; as?: "div" | "section"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("in"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  const T = Tag as "div";
  return <T ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</T>;
}
