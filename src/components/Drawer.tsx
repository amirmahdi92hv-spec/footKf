"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { BallMark } from "./Brand";

const links: [string, string][] = [["/", "خانه"], ["/matches", "بازی‌ها و نتایج"], ["/competitions", "لیگ‌ها و جام‌ها"], ["/stats", "آمار و ستاره‌ها"], ["/transfers", "نقل‌وانتقالات"], ["/news", "اخبار"], ["/search", "جستجو"], ["/settings", "تنظیمات"], ["/about", "دربارهٔ فوت‌کی‌اف"]];
export function Drawer() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const p = usePathname();
  useEffect(() => setOpen(false), [p]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [open]);
  return (
    <>
      <button className="burger" aria-label="باز کردن منو" aria-expanded={open} onClick={() => setOpen(true)}><i /><i /><i /></button>
      {mounted && createPortal(<>
      <div className={`scrim ${open ? "on" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${open ? "on" : ""}`} aria-hidden={!open} aria-label="منوی اصلی">
        <div className="dh"><span className="dmark"><BallMark spin id="dr" /></span><div><b>FootKf</b><small>فوت‌کی‌اف</small></div><button className="x" aria-label="بستن" onClick={() => setOpen(false)}>✕</button></div>
        <nav>{links.map(([h, l], i) => <Link key={h} href={h} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }} aria-current={(h === "/" ? p === "/" : p.startsWith(h)) ? "page" : undefined}>{l}</Link>)}</nav>
        <p className="dfoot">داده‌ها از منابع رسمی و آزاد؛ بعضی بخش‌ها ممکن است با تأخیر به‌روز شوند.</p>
      </aside></>, document.body)}
    </>
  );
}
