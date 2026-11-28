/** Fixed decorative background: soft moving glows, faint pitch markings and a grain layer. Purely visual, pointer-events none. */
export function Ambient() {
  return (
    <div className="amb" aria-hidden>
      <i className="blob b1" /><i className="blob b2" /><i className="blob b3" />
      <svg className="pitch" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="40" y="30" width="720" height="460" rx="6" /><line x1="400" y1="30" x2="400" y2="490" /><circle cx="400" cy="260" r="62" /><circle cx="400" cy="260" r="3" fill="currentColor" />
        <rect x="40" y="150" width="110" height="220" /><rect x="650" y="150" width="110" height="220" /><rect x="40" y="205" width="40" height="110" /><rect x="720" y="205" width="40" height="110" />
        <path d="M150 215a62 62 0 010 90M650 215a62 62 0 000 90" />
      </svg>
      <i className="grain" />
    </div>
  );
}
