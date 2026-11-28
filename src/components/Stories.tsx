"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export interface Story { kind: "video" | "league"; id: string; title: string; href?: string; image?: string | null; ytid?: string }
export function Stories({ items }: { items: Story[] }) {
  const [open, setOpen] = useState<Story | null>(null);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  if (!items.length) return null;
  return (
    <>
      <div className="stories" role="list">
        {items.map((s) => {
          const inner = (<><span className={`ring ${s.kind}`}><span className="face2">{s.image ? <img src={s.image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={(e) => ((e.target as HTMLImageElement).style.display = "none")} /> : null}<b>{s.title.slice(0, 1)}</b>{s.kind === "video" && <i className="play" />}</span></span><small>{s.title}</small></>);
          return s.kind === "video" ? <button key={s.id} role="listitem" className="story" onClick={() => setOpen(s)}>{inner}</button> : <Link key={s.id} role="listitem" className="story" href={s.href ?? "#"}>{inner}</Link>;
        })}
      </div>
      {open?.ytid && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <div className="mbox" onClick={(e) => e.stopPropagation()}>
            <button className="x" aria-label="بستن" onClick={() => setOpen(null)}>✕</button>
            <iframe src={`https://www.youtube-nocookie.com/embed/${open.ytid}?autoplay=1&rel=0&modestbranding=1`} title={open.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
            <p>{open.title}<small> · FootKf</small></p>
          </div>
        </div>
      )}
    </>
  );
}
