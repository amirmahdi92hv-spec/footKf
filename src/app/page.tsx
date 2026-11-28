import Link from "next/link";
import { liveMatches, matchesOn, latestSync, upcomingMatches, featuredCompetition, standingsWithTeams, newsWithImages, topScorersAll, highlightsList, competitions } from "@/lib/queries";
import { todayYmd, compName, ago, num } from "@/lib/format";
import { teamFa } from "@/lib/teamNames";
import { MatchList, Empty } from "@/components/MatchList";
import { Hero } from "@/components/Hero";
import { HeroCarousel } from "@/components/HeroCarousel";
import { Standings } from "@/components/Standings";
import { Freshness } from "@/components/Freshness";
import { FavTeams } from "@/components/Fav";
import { AdSlot } from "@/components/AdSlot";
import { AutoRefresh } from "@/components/AutoRefresh";
import { Reveal } from "@/components/Reveal";
import { Stories, type Story } from "@/components/Stories";
import { NewsCarousel } from "@/components/NewsCarousel";
import { CountUp } from "@/components/CountUp";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { BallIcon, TargetIcon, FlameIcon, WhistleIcon } from "@/components/Icons2";
export const dynamic = "force-dynamic";

export default async function Home() {
  const [live, today, last, ups, comp, news, stars, hl, comps] = await Promise.all([liveMatches(), matchesOn(todayYmd()), latestSync(), upcomingMatches(3), featuredCompetition(), newsWithImages(12), topScorersAll(8), highlightsList(), competitions()]);
  const table = comp ? await standingsWithTeams(Number(comp.id)) : [];
  const featured = [...live.slice(0, 3), ...ups].slice(0, 4);
  const todayRest = today.filter((m) => !live.some((l) => l.id === m.id));
  const stories: Story[] = [
    ...hl.map((h) => ({ kind: "video" as const, id: `v${h.id}`, title: String(h.title), ytid: String(h.youtube_id), image: `https://i.ytimg.com/vi/${h.youtube_id}/hqdefault.jpg` })),
    ...comps.slice(0, 12).map((c) => ({ kind: "league" as const, id: `c${c.id}`, title: compName(String(c.code), String(c.name)), href: `/competitions/${c.code}`, image: (c.emblem_url as string | null) ?? null })),
  ];
  const cards = news.map((n) => ({ id: Number(n.id), title: String(n.title_fa ?? n.title), translated: Boolean(n.title_fa), source: String(n.source_name), url: String(n.source_url), image: (n.image_url as string | null) ?? null, ago: ago(String(n.published_at)) ?? "" }));
  return (<>
    {live.length > 0 && <AutoRefresh seconds={30} />}
    <Freshness lastOk={last} />
    <Stories items={stories} />
    {cards.length > 0 && <div className="ticker" aria-label="تیتر اخبار"><span className="lab">خبر</span><div className="mask"><div className="track">
      {[...cards.slice(0, 8), ...cards.slice(0, 8)].map((n, i) => <a key={i} href={n.url} target="_blank" rel="noopener noreferrer nofollow" aria-hidden={i >= 8}>{n.title}</a>)}</div></div></div>}
    {featured.length > 0 ? <HeroCarousel>{featured.map((m) => <Hero key={m.id} m={m} />)}</HeroCarousel> : <Empty title="بازی‌ای برای نمایش نیست" hint="بعد از همگام‌سازی داده، بازی‌ها اینجا نمایش داده می‌شوند." />}
    {cards.length > 0 && <Reveal><h2 className="sec"><FlameIcon />داغ‌ترین خبرها<Link href="/news">همه اخبار ←</Link></h2><NewsCarousel items={cards} /></Reveal>}
    <div className="cols">
      <div>
        {live.length > 1 && <Reveal><h2 className="sec"><WhistleIcon />بازی‌های زنده <span className="pill live">{num(live.length)}</span></h2><MatchList rows={live} /></Reveal>}
        <Reveal><h2 className="sec"><BallIcon />بازی‌های امروز<Link href="/matches">همهٔ بازی‌ها ←</Link></h2>
          {todayRest.length ? <MatchList rows={todayRest} /> : <Empty title="امروز بازی دیگری نیست" hint="از بخش «بازی‌ها» روزهای دیگر را ببینید." />}</Reveal>
        <div style={{ marginTop: 16 }}><FavTeams /></div>
      </div>
      <aside className="side">
        {comp && table.length > 0 && <Reveal delay={80}><h2 className="sec" style={{ marginTop: 0 }}>{compName(String(comp.code), String(comp.name))}<Link href={`/competitions/${comp.code}`}>جدول کامل ←</Link></h2><Standings rows={table} code={String(comp.code)} compact /></Reveal>}
        <AdSlot slot="sidebar" />
      </aside>
    </div>
    {stars.length > 0 && <Reveal><h2 className="sec"><TargetIcon />ستاره‌های فصل<Link href="/stats">آمار کامل ←</Link></h2>
      <div className="stars">{stars.map((s, i) => (
        <Link key={String(s.id)} href={`/players/${s.id}`} className="scard"><span className="rankchip">{num(i + 1)}</span>
          <PlayerAvatar src={s.image_url as string | null} name={String(s.name)} /><b>{String(s.name_fa ?? s.name)}</b><small>{teamFa(String(s.team ?? ""), s.team_fa as string | null)}</small>
          <span className="big"><CountUp to={Number(s.goals)} /></span><span className="lab">گل</span></Link>))}</div></Reveal>}
  </>);
}
