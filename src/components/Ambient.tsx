/** Night-match stadium backdrop (pure SVG/CSS): floodlight beams, packed stands with twinkling phone lights, striped turf in perspective. */
const rnd = (i: number, n: number) => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };
const COLORS = ["#fff4cf", "#ffd27a", "#bfe3ff", "#ffffff"];
const dots = Array.from({ length: 120 }, (_, i) => {
  const row = Math.floor(rnd(i, 1) * 5), y = 150 + row * 24 + rnd(i, 2) * 14, spread = 0.55 + row * 0.1;
  return { x: 720 + (rnd(i, 3) - 0.5) * 1500 * spread * 1.5, y, r: 0.9 + rnd(i, 4) * 1.5, c: COLORS[i % 4], g: i % 4 };
}).filter((d) => d.x > 0 && d.x < 1440);

export function Ambient() {
  return (
    <div className="amb" aria-hidden>
      <div className="sky" />
      <i className="beam bm1" /><i className="beam bm2" /><i className="beam bm3" /><i className="beam bm4" />
      <i className="lamp l1" /><i className="lamp l2" /><i className="lamp l3" /><i className="lamp l4" />
      <svg className="stands" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="st1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1426" /><stop offset="1" stopColor="#050912" /></linearGradient>
          <linearGradient id="st2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#101c36" /><stop offset="1" stopColor="#070d1b" /></linearGradient>
        </defs>
        <path d="M0 150Q720 40 1440 150V420H0z" fill="url(#st1)" />
        <path d="M0 150Q720 40 1440 150" fill="none" stroke="#2a3d66" strokeWidth="2" opacity=".7" />
        <path d="M0 215Q720 115 1440 215V420H0z" fill="url(#st2)" />
        <path d="M0 215Q720 115 1440 215" fill="none" stroke="#33497a" strokeWidth="2" opacity=".6" />
        <path d="M0 285Q720 205 1440 285V420H0z" fill="#060b16" />
        {[0, 1, 2, 3].map((g) => <g key={g} className={`tw tw${g}`}>{dots.filter((d) => d.g === g).map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c} />)}</g>)}
        {[170, 330, 560, 880, 1110, 1270].map((x) => <rect key={x} x={x} y="118" width="46" height="9" rx="2" fill="#ffffff" opacity=".12" />)}
      </svg>
      <div className="turf"><i className="stripes" /><i className="ccircle" /><i className="midline" /></div>
      <i className="fball" />
      <div className="vignette" />
    </div>
  );
}
