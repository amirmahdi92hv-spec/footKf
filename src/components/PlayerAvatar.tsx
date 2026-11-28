export function PlayerAvatar({ src, name, cls = "pava" }: { src?: string | null; name: string; cls?: string }) {
  return <span className={cls}>{src ? <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" /> : <span>{name.trim().slice(0, 1).toUpperCase()}</span>}</span>;
}
