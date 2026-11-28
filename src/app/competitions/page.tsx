import Link from "next/link";
import { competitionsByKind } from "@/lib/queries";
import { compName } from "@/lib/format";
import { Crest, Empty } from "@/components/MatchList";
import { Reveal } from "@/components/Reveal";
import { TrophyIcon, BallIcon } from "@/components/Icons2";
export const dynamic = "force-dynamic";
export const metadata = { title: "لیگ‌ها و جام‌ها" };

type R = Record<string, unknown>;
const Grid = ({ rows }: { rows: R[] }) => (
  <div className="grid2">{rows.map((c, i) => (
    <Link key={String(c.id)} href={`/competitions/${c.code}`} className="panel pad card-link rise" style={{ display: "flex", alignItems: "center", gap: 14, ["--i" as string]: i }}>
      <Crest src={c.emblem_url as string | null} name={String(c.name)} size={48} />
      <span><b style={{ fontSize: 16 }}>{compName(String(c.code), String(c.name))}</b><small className="muted" style={{ display: "block" }}>{String(c.country ?? "")}</small></span></Link>))}</div>
);
export default async function Competitions() {
  const { leagues, cups } = await competitionsByKind();
  return (<><h1>لیگ‌ها و جام‌ها</h1>
    {!leagues.length && !cups.length && <Empty title="هنوز رقابتی همگام‌سازی نشده" />}
    {leagues.length > 0 && <Reveal><h2 className="sec"><BallIcon />لیگ‌ها</h2><Grid rows={leagues} /></Reveal>}
    {cups.length > 0 && <Reveal><h2 className="sec"><TrophyIcon kind="continental" id="cp" />جام‌ها و مسابقات حذفی</h2><Grid rows={cups} /></Reveal>}</>);
}
