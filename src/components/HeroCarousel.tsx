"use client";
import { useEffect, useState } from "react";
export function HeroCarousel({ children }: { children: React.ReactNode[] }) {
  const [i, setI] = useState(0); const [hold, setHold] = useState(false);
  const n = children.length;
  useEffect(() => { if (n < 2 || hold || matchMedia("(prefers-reduced-motion: reduce)").matches) return; const id = setInterval(() => setI((x) => (x + 1) % n), 6500); return () => clearInterval(id); }, [n, hold]);
  return (
    <div className="hcar" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="hslides" style={{ transform: `translateX(${i * 100}%)` }}>{children.map((c, k) => <div className="hslide" key={k} aria-hidden={k !== i}>{c}</div>)}</div>
      {n > 1 && <div className="hdots" role="tablist">{children.map((_, k) => <button key={k} role="tab" aria-selected={k === i} aria-label={`اسلاید ${k + 1}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>}
    </div>
  );
}
