// Animated football-themed icon set (pure SVG + CSS, no images).
const base = { viewBox: "0 0 48 48", "aria-hidden": true } as const;
export const BallIcon = () => <svg {...base} className="ico ico-ball"><circle cx="24" cy="24" r="19" fill="#0d1526" stroke="#22d38a" strokeWidth="2.2" /><polygon points="24,15 32,21 29,31 19,31 16,21" fill="#22d38a" /><path d="M24 15V6M32 21l9-3M29 31l6 8M19 31l-6 8M16 21l-9-3" stroke="#22d38a" strokeWidth="1.8" strokeLinecap="round" /></svg>;
export const WhistleIcon = () => <svg {...base} className="ico ico-whistle"><path d="M6 20h22a10 10 0 11-9 14.5L6 28z" fill="#f5b942" /><circle cx="30" cy="31" r="5" fill="#0d1526" /><rect x="6" y="18" width="14" height="5" rx="2" fill="#ffd27a" /></svg>;
export const BootIcon = () => <svg {...base} className="ico ico-boot"><path d="M6 12h10l2 8 14 4c5 1 10 3 10 8v4H6z" fill="#22d38a" /><path d="M6 36h36" stroke="#0d1526" strokeWidth="3" /><path d="M12 40v4M20 40v4M30 40v4M38 40v4" stroke="#8b9bb8" strokeWidth="3" strokeLinecap="round" /></svg>;
export const GloveIcon = () => <svg {...base} className="ico ico-glove"><path d="M14 40V22l-4-8a3 3 0 015-2l3 5V8a3 3 0 016 0v10V6a3 3 0 016 0v12V9a3 3 0 016 0v18c0 8-4 13-12 13z" fill="#4aa8ff" /><rect x="14" y="36" width="20" height="6" rx="2" fill="#0d1526" /></svg>;
export const TargetIcon = () => <svg {...base} className="ico ico-target"><circle cx="24" cy="24" r="19" fill="none" stroke="#ff4d5a" strokeWidth="3" /><circle cx="24" cy="24" r="11" fill="none" stroke="#eaf0fb" strokeWidth="3" /><circle cx="24" cy="24" r="4" fill="#ff4d5a" /></svg>;
export const FlameIcon = () => <svg {...base} className="ico ico-flame"><path d="M24 4c2 8 10 11 10 22a10 10 0 01-20 0c0-5 3-7 4-11 3 2 3 5 3 7 3-3 4-10 3-18z" fill="#ff7a3d" /><path d="M24 24c1 4 5 5 5 9a5 5 0 01-10 0c0-3 4-5 5-9z" fill="#ffd27a" /></svg>;

export type TrophyKind = "league" | "cup" | "continental" | "individual" | "other";
const COLORS: Record<TrophyKind, [string, string]> = { league: ["#ffd76a", "#c8921a"], cup: ["#e6ecf7", "#8b9bb8"], continental: ["#6fc2ff", "#2b7fd6"], individual: ["#3dffb0", "#0ea66a"], other: ["#cfa7ff", "#7b4bd6"] };
export function TrophyIcon({ kind = "other", id = "t" }: { kind?: TrophyKind; id?: string }) {
  const [a, b] = COLORS[kind];
  return (
    <svg {...base} className="ico ico-trophy">
      <defs><linearGradient id={`${id}${kind}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      {kind === "individual" ? <><circle cx="24" cy="21" r="14" fill={`url(#${id}${kind})`} /><polygon points="24,12 31,17 28,26 20,26 17,17" fill="#06210f" opacity=".75" /><rect x="17" y="36" width="14" height="4" rx="1.5" fill={b} /><rect x="14" y="40" width="20" height="4" rx="1.5" fill={a} /></>
        : <><path d="M12 6h24v12a12 12 0 01-24 0z" fill={`url(#${id}${kind})`} /><path d="M12 10H6v4a8 8 0 008 8M36 10h6v4a8 8 0 01-8 8" fill="none" stroke={b} strokeWidth="3" /><rect x="21" y="30" width="6" height="7" fill={b} /><rect x="14" y="37" width="20" height="5" rx="2" fill={a} /></>}
      <clipPath id={`${id}${kind}c`}>{kind === "individual" ? <circle cx="24" cy="21" r="14" /> : <path d="M12 6h24v12a12 12 0 01-24 0z" />}</clipPath>
      <g clipPath={`url(#${id}${kind}c)`}><path className="shine" d="M10 4l6 0-8 30-6 0z" fill="#fff" opacity="0" /></g>
    </svg>
  );
}
