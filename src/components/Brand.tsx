const pts = (r: number, cx = 32, cy = 32, rot = -90) => Array.from({ length: 5 }, (_, k) => { const a = ((rot + k * 72) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const; });
const poly = (p: readonly (readonly [number, number])[]) => p.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");

/** FootKf mark: a football whose centre patch is the "K" hub, wrapped by an orbiting ring. */
export function BallMark({ spin = false, id = "bm" }: { spin?: boolean; id?: string }) {
  const inner = pts(8.5), outer = pts(25);
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={spin ? "ballmark spin" : "ballmark"}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3dffb0" /><stop offset="1" stopColor="#0ea66a" /></linearGradient>
        <radialGradient id={`${id}b`} cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#16233f" /><stop offset="1" stopColor="#060b16" /></radialGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill={`url(#${id}b)`} stroke={`url(#${id}g)`} strokeWidth="2.4" />
      {inner.map(([x, y], i) => <line key={i} x1={x} y1={y} x2={outer[i][0]} y2={outer[i][1]} stroke={`url(#${id}g)`} strokeWidth="1.6" strokeLinecap="round" opacity=".85" />)}
      <polygon points={poly(inner)} fill={`url(#${id}g)`} />
      {outer.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.1" fill="#3dffb0" opacity=".9" />)}
      <ellipse className="orbit" cx="32" cy="32" rx="26.5" ry="10.5" fill="none" stroke="#3dffb0" strokeOpacity=".55" strokeWidth="1" strokeDasharray="3 5" transform="rotate(-24 32 32)" />
    </svg>
  );
}
export function Logo() {
  return <span className="logo"><span className="logo-mark"><BallMark spin id="hdr" /></span><span className="logo-word">Foot<b>Kf</b></span><span className="logo-fa">فوت‌کی‌اف</span></span>;
}
