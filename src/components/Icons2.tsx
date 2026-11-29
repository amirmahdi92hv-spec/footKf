// Animated football-themed icon set (pure SVG + CSS, no images).
const base = { viewBox: "0 0 48 48", "aria-hidden": true } as const;
export const BallIcon = () => <svg {...base} className="ico ico-ball"><circle cx="24" cy="24" r="19" fill="#0d1526" stroke="#22d38a" strokeWidth="2.2" /><polygon points="24,15 32,21 29,31 19,31 16,21" fill="#22d38a" /><path d="M24 15V6M32 21l9-3M29 31l6 8M19 31l-6 8M16 21l-9-3" stroke="#22d38a" strokeWidth="1.8" strokeLinecap="round" /></svg>;
export const WhistleIcon = () => <svg {...base} className="ico ico-whistle"><path d="M6 20h22a10 10 0 11-9 14.5L6 28z" fill="#f5b942" /><circle cx="30" cy="31" r="5" fill="#0d1526" /><rect x="6" y="18" width="14" height="5" rx="2" fill="#ffd27a" /></svg>;
export const BootIcon = () => <svg {...base} className="ico ico-boot"><path d="M6 12h10l2 8 14 4c5 1 10 3 10 8v4H6z" fill="#22d38a" /><path d="M6 36h36" stroke="#0d1526" strokeWidth="3" /><path d="M12 40v4M20 40v4M30 40v4M38 40v4" stroke="#8b9bb8" strokeWidth="3" strokeLinecap="round" /></svg>;
export const GloveIcon = () => <svg {...base} className="ico ico-glove"><path d="M14 40V22l-4-8a3 3 0 015-2l3 5V8a3 3 0 016 0v10V6a3 3 0 016 0v12V9a3 3 0 016 0v18c0 8-4 13-12 13z" fill="#4aa8ff" /><rect x="14" y="36" width="20" height="6" rx="2" fill="#0d1526" /></svg>;
export const TargetIcon = () => <svg {...base} className="ico ico-target"><circle cx="24" cy="24" r="19" fill="none" stroke="#ff4d5a" strokeWidth="3" /><circle cx="24" cy="24" r="11" fill="none" stroke="#eaf0fb" strokeWidth="3" /><circle cx="24" cy="24" r="4" fill="#ff4d5a" /></svg>;
export const FlameIcon = () => <svg {...base} className="ico ico-flame"><path d="M24 4c2 8 10 11 10 22a10 10 0 01-20 0c0-5 3-7 4-11 3 2 3 5 3 7 3-3 4-10 3-18z" fill="#ff7a3d" /><path d="M24 24c1 4 5 5 5 9a5 5 0 01-10 0c0-3 4-5 5-9z" fill="#ffd27a" /></svg>;

export type TrophyKind = "league" | "cup" | "continental" | "individual" | "other";
const COLORS: Record<TrophyKind, [string, string]> = { league: ["#ffe38a", "#c8921a"], cup: ["#f2f6fc", "#8b9bb8"], continental: ["#8fd0ff", "#2b7fd6"], individual: ["#7dffc8", "#0ea66a"], other: ["#d9bcff", "#7b4bd6"] };
export const GLOW: Record<TrophyKind, string> = { league: "#ffd25a", cup: "#cfd9ea", continental: "#4aa8ff", individual: "#2fe39a", other: "#b48cff" };

type Shape = "bigcup" | "worldcup" | "ballon" | "boot" | "glove" | "star" | "shield" | "crowncup" | "cupribbon" | "medal";
export function trophyShape(label: string, kind: TrophyKind): Shape {
  const l = label.toLowerCase();
  if (/world cup/.test(l)) return "worldcup";
  if (/champions league|europa|conference league|european championship|euro |copa|nations league|club world/.test(l)) return "bigcup";
  if (/ballon/.test(l)) return "ballon";
  if (/golden boot|golden shoe|top scorer/.test(l)) return "boot";
  if (/golden glove|goalkeeper|yashin/.test(l)) return "glove";
  if (/player of the|young player|team of the|footballer of/.test(l)) return "star";
  if (/shield|super cup|supercup|supercopa|supercoppa/.test(l)) return "shield";
  if (kind === "league") return "crowncup";
  if (kind === "cup") return "cupribbon";
  return "medal";
}
export function TrophyIcon({ kind = "other", label = "", id = "t" }: { kind?: TrophyKind; label?: string; id?: string }) {
  const [a, b] = COLORS[kind], g = `${id}${kind}g`, shape = trophyShape(label, kind);
  const f = `url(#${g})`;
  return (
    <svg {...base} className="ico ico-trophy" data-shape={shape}>
      <defs><linearGradient id={g} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      {shape === "bigcup" && <><path d="M15 5h18c0 11-3 17-9 19-6-2-9-8-9-19z" fill={f} /><path d="M15 8C6 6 3 15 12 21c2 1 3 2 5 2M33 8c9-2 12 7 3 13-2 1-3 2-5 2" fill="none" stroke={b} strokeWidth="3" strokeLinecap="round" /><rect x="21.5" y="24" width="5" height="9" fill={b} /><rect x="14" y="33" width="20" height="4" rx="1.5" fill={a} /><rect x="11" y="37" width="26" height="6" rx="2" fill={b} /></>}
      {shape === "worldcup" && <><circle cx="24" cy="13" r="9.5" fill={f} /><path d="M12 24c0 9 4 11 12 13 8-2 12-4 12-13-3 4-7 5-12 5s-9-1-12-5z" fill={f} /><rect x="14" y="37" width="20" height="3" fill={a} /><rect x="13" y="40" width="22" height="5" rx="1.5" fill="#12b886" /><rect x="13" y="42" width="22" height="1.4" fill="#ffe38a" /><path d="M18 9c3-2 8-2 12 1M16 14c5 2 11 2 16 0" stroke={b} strokeWidth="1.2" fill="none" /></>}
      {shape === "ballon" && <><circle cx="24" cy="19" r="14" fill={f} /><polygon points="24,11 30,15.5 28,23 20,23 18,15.5" fill="#1b1405" opacity=".7" /><path d="M24 11V5M30 15.5l5-2M28 23l4 5M20 23l-4 5M18 15.5l-5-2" stroke="#1b1405" strokeWidth="1.2" opacity=".6" /><path d="M10 40c5-5 9-6 14-6s9 1 14 6z" fill={b} /><rect x="14" y="40" width="20" height="4" rx="1.5" fill={a} /></>}
      {shape === "boot" && <><path d="M7 8h11l2 9 15 4c5 1 8 4 8 9v5H7z" fill={f} /><path d="M7 35h36" stroke="#1b1405" strokeWidth="2.5" opacity=".6" /><path d="M13 39v4M21 39v4M31 39v4M39 39v4" stroke={b} strokeWidth="3" strokeLinecap="round" /><path d="M22 20l4 1M24 25l5 1" stroke="#1b1405" strokeWidth="1.5" opacity=".5" /></>}
      {shape === "glove" && <path d="M13 41V22l-4-8a3 3 0 015-2l3 5V7a3 3 0 016 0v11V5a3 3 0 016 0v13V8a3 3 0 016 0v19c0 9-4 14-13 14z" fill={f} />}
      {shape === "star" && <><path d="M17 26l-4 17 11-5 11 5-4-17z" fill={b} /><circle cx="24" cy="19" r="14" fill={f} /><polygon points="24,9 27,16 34,17 29,22 30,29 24,25.5 18,29 19,22 14,17 21,16" fill="#1b1405" opacity=".65" /></>}
      {shape === "shield" && <><path d="M9 6h30v16c0 10-9 17-15 20-6-3-15-10-15-20z" fill={f} /><path d="M24 12l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#1b1405" opacity=".6" /><rect x="14" y="42" width="20" height="3" rx="1" fill={b} /></>}
      {shape === "crowncup" && <><path d="M15 7l4 4 5-7 5 7 4-4v7H15z" fill={a} /><path d="M14 15h20c0 9-3 14-10 16-7-2-10-7-10-16z" fill={f} /><path d="M14 17c-7-1-8 6-2 9M34 17c7-1 8 6 2 9" fill="none" stroke={b} strokeWidth="2.6" strokeLinecap="round" /><rect x="21.5" y="31" width="5" height="7" fill={b} /><rect x="14" y="38" width="20" height="6" rx="2" fill={a} /></>}
      {shape === "cupribbon" && <><path d="M13 6h22v11a11 11 0 01-22 0z" fill={f} /><path d="M13 9H7v3a7 7 0 007 7M35 9h6v3a7 7 0 01-7 7" fill="none" stroke={b} strokeWidth="2.6" /><path d="M9 14l-3 14 4-3 3 5 1-13zM39 14l3 14-4-3-3 5-1-13z" fill="#e0445a" opacity=".9" /><rect x="21" y="28" width="6" height="8" fill={b} /><rect x="14" y="36" width="20" height="6" rx="2" fill={a} /></>}
      {shape === "medal" && <><path d="M15 4l6 14h6l6-14z" fill="#e0445a" /><circle cx="24" cy="29" r="13" fill={f} /><circle cx="24" cy="29" r="9" fill="none" stroke="#1b1405" strokeWidth="1.4" opacity=".5" /><polygon points="24,22 26,27 31,27.5 27,31 28.5,36 24,33 19.5,36 21,31 17,27.5 22,27" fill="#1b1405" opacity=".55" /></>}
      <clipPath id={`${g}c`}><rect x="6" y="4" width="36" height="40" rx="6" /></clipPath>
      <g clipPath={`url(#${g}c)`}><path className="shine" d="M8 2l7 0-9 44-7 0z" fill="#fff" opacity="0" /></g>
    </svg>
  );
}
