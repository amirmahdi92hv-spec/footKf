"use client";
import { useState } from "react";
/** Real trophy photo (Wikimedia Commons). If it fails to load, the drawn trophy icon is shown instead. */
export function TrophyImg({ src, alt, fallback }: { src: string; alt: string; fallback: React.ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return <span className="frame"><img className="timg" src={src} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} /><i className="tshine" /></span>;
}
