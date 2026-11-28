import Link from "next/link";
import { competitionsWithScorers, scorersOf, bestTeams, competitionByCode } from "@/lib/queries";
import { compName, num } from "@/lib/format";
import { teamFa } from "@/lib/teamNames";
import { Crest, Empty } from "@/components/MatchList";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { Tabs } from "@/components/Tabs";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { BootIcon, GloveIcon, FlameIcon, TargetIcon } from "@/components/Icons2";
export const dynamic = "force-dynamic";
export const metadata = { title: "آمار و ستاره‌های فصل", description: "برترین گلزنان، بهترین خط حمله و دفاع و آمار تیم‌ها در لیگ‌های معتبر فوتبال." };
type R = Record<string, unknown>;

const TeamBoard = ({ rows, unit }: { rows: R[]; unit: string }) => (
  <div className="panel">{rows.map((t, i) => (
    <Link key={String(t.team_id)} href={`/teams/${t.team_id}`} className="lead"><span className="rank">{num(i + 1)}</span><Crest src={t.crest_url as string | null} name={String(t.name)} size={26} />
      <span className="nm2">{teamFa(String(t.name), t.name_fa as string | null)}<small>{unit}</small></span><span className="val"><CountUp to={Number(t.v)} /></span></Link>))}</div>
);

export default async function Stats({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const comps = await competitionsWithScorers();
  if (!comps.length) return (<><h1>آمار</h1><Empty title="هنوز آماری در دسترس نیست" hint="بعد از همگام‌سازی گلزنان لیگ‌ها این بخش پر می‌شود." /></>);
  const code = (await searchParams).tab;
  const cur = comps.find((c) => String(c.code) === code) ?? comps[0];
  const id = Number(cur.id);
  const [sc, teams] = await Promise.all([scorersOf(id), bestTeams(id)]);
  const max = Math.max(1, ...sc.map((x) => Number(x.goals)));
  return (<>
    <h1>آمار و ستاره‌های فصل</h1>
    <Tabs base="/stats" current={String(cur.code)} items={comps.map((c) => [String(c.code), compName(String(c.code), String(c.name))] as [string, string])} />
    <Reveal><h2 className="sec"><BootIcon />آقای گل‌ها <small className="muted" style={{ fontWeight: 500 }}>({compName(String(cur.code), String(cur.name))})</small></h2>
      <div className="panel">{sc.map((x, i) => (
        <Link key={String(x.id)} href={`/players/${x.id}`} className="lead"><span className="rank">{num(i + 1)}</span><PlayerAvatar src={x.image_url as string | null} name={String(x.name)} cls="mini" />
          <span className="nm2">{String(x.name_fa ?? x.name)}<small>{teamFa(String(x.team ?? ""), x.team_fa as string | null)}{x.played != null ? ` · ${num(Number(x.played))} بازی` : ""}{x.assists != null ? ` · ${num(Number(x.assists))} پاس گل` : ""}</small>
            <span className="bar"><i style={{ ["--w" as string]: `${(Number(x.goals) / max) * 100}%` }} /></span></span><span className="val"><CountUp to={Number(x.goals)} /></span></Link>))}</div></Reveal>
    <div className="sgrid">
      <Reveal><h2 className="sec"><FlameIcon />بهترین خط حمله</h2><TeamBoard rows={teams.attack} unit="گل زده" /></Reveal>
      <Reveal delay={90}><h2 className="sec"><GloveIcon />بهترین خط دفاع</h2><TeamBoard rows={teams.defence} unit="گل خورده" /></Reveal>
      <Reveal delay={180}><h2 className="sec"><TargetIcon />بیشترین برد</h2><TeamBoard rows={teams.wins} unit="برد" /></Reveal>
    </div>
    <p className="muted" style={{ fontSize: 12, marginTop: 16 }}>آمار گلزنان از منبع رسمی داده‌ی لیگ‌ها گرفته می‌شود و فقط گلزنان برتر را شامل است.</p>
  </>);
}
