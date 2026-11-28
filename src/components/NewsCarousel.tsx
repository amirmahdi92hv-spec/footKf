"use client";
import { useEffect, useRef, useState } from "react";

export interface NewsCard { id: number; title: string; translated: boolean; source: string; url: string; image: string | null; ago: string }
export function NewsCarousel({ items }: { items: NewsCard[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const card = el.querySelector<HTMLElement>(".ncard"); if (!card) return;
      const step = card.offsetWidth + 14, rtl = getComputedStyle(el).direction === "rtl";
      const atEnd = Math.abs(el.scrollLeft) + el.clientWidth >= el.scrollWidth - 4;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + (rtl ? -step : step), behavior: "smooth" });
    }, 3800);
    return () => clearInterval(id);
  }, [paused]);
  if (!items.length) return null;
  return (
    <div className="ncar" ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)}>
      {items.map((n) => (
        <a key={n.id} className="ncard" href={n.url} target="_blank" rel="noopener noreferrer nofollow">
          <div className="nimg">{n.image ? <img src={n.image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={(e) => ((e.target as HTMLImageElement).style.display = "none")} /> : null}<span className="ngrad" /><span className="nsrc">{n.source}</span></div>
          <div className="nbody"><b>{n.title}</b><small>{n.ago}{n.translated ? " · ترجمهٔ ماشینی عنوان" : ""}</small></div>
        </a>
      ))}
    </div>
  );
}
