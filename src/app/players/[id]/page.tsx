import { notFound } from "next/navigation";
import Link from "next/link";
import { playerById, playerSeasonStats, newsAboutPlayer } from "@/lib/queries";
import { playerBio } from "@/lib/wikipedia";
import { getProfile, isStale, refreshProfile } from "@/lib/profiles";
import { teamFa } from "@/lib/teamNames";
import { flag } from "@/lib/flags";
import { dateFa, num, compName, ago } from "@/lib/format";
import { Reveal } from "@/components/Reveal";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { CountUp } from "@/components/CountUp";
import { TrophyIcon, BootIcon, FlameIcon, GLOW } from "@/components/Icons2";
import { TrophyImg } from "@/components/TrophyImg";
export const dynamic = "force-dynamic";
const POS: Record<string, string> = { Goalkeeper: "دروازه‌بان", Defence: "مدافع", Midfield: "هافبک", Offence: "مهاجم" };

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const p = Number.isInteger(id) ? await playerById(id) : undefined;
  if (!p) return { title: "بازیکن پیدا نشد", robots: { index: false } };
  const stats = await playerSeasonStats(id);
  const n = String(p.name_fa ?? p.name);
  return { title: `${n} | مشخصات، افتخارات و آمار`, description: `مشخصات، تیم فعلی، سوابق و آمار ${n}.`, alternates: { canonical: `/players/${id}` }, robots: stats.length ? undefined : { index: false, follow: true } };
}

export default async function Player({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const p = Number.isInteger(id) ? await playerById(id) : undefined;
  if (!p) notFound();
  let prof = await getProfile(id);
  if (isStale(prof)) { // lazy Wikidata fetch, capped so the page never hangs
    const fresh = await Promise.race([refreshProfile(id, String(p.name), p.birth_date ? String(p.birth_date) : null), new Promise<null>((r) => setTimeout(() => r(null), 7000))]);
    prof = fresh ?? prof;
  }
  const [bio, stats, news] = await Promise.all([playerBio(String(p.name)), playerSeasonStats(id), newsAboutPlayer(String(p.name))]);
  const age = p.birth_date ? Math.floor((Date.now() - new Date(String(p.birth_date)).getTime()) / 31557600000) : null;
  const nat = (prof?.citizenship ?? (p.nationality as string | null)) || null;
  const facts: [string, string | null][] = [
    ["پست", p.position ? (POS[String(p.position)] ?? String(p.position)) : null], ["ملیت", nat ? `${flag(p.nationality as string | null)} ${nat}`.trim() : null],
    ["سن", age ? `${num(age)} سال` : null], ["قد", prof?.heightCm ? `${num(prof.heightCm)} سانتی‌متر` : null],
    ["تاریخ تولد", p.birth_date ? dateFa(`${p.birth_date}T12:00:00Z`) : null], ["محل تولد", prof?.birthPlace ?? null],
  ];
  const career = prof?.career ?? [], honors = prof?.honors ?? [];
  const maxGoals = Math.max(1, ...career.map((c) => c.goals ?? 0));
  const years = (c: { from: number | null; to: number | null }) => `${c.from ? num(c.from).replace(/٬/g, "") : "؟"}–${c.to ? num(c.to).replace(/٬/g, "") : "اکنون"}`;
  return (<>
    <section className="phead rise">
      <div className="pphoto"><PlayerAvatar src={prof?.imageUrl} name={String(p.name)} /></div>
      <div style={{ flex: 1, minWidth: 200 }}>
        <h1>{String(p.name_fa ?? p.name)}</h1>
        <div className="sub">{p.team_id ? <Link href={`/teams/${p.team_id}`} style={{ color: "var(--accent)", fontWeight: 700 }}>{teamFa(String(p.team_name), null)}</Link> : <span>بدون تیم ثبت‌شده</span>}{nat && <span>{flag(p.nationality as string | null)} {nat}</span>}</div>
        {prof?.imageUrl && prof.imageCreditUrl && <div className="phoot">عکس: <a href={prof.imageCreditUrl} target="_blank" rel="noopener noreferrer">ویکی‌مدیا کامنز</a> · FootKf</div>}
      </div>
    </section>
    <Reveal><div className="panel facts">{facts.map(([k, v]) => <div key={k}><small>{k}</small><b>{v ?? "نامشخص"}</b></div>)}</div></Reveal>

    {stats.length > 0 && <Reveal><h2 className="sec"><BootIcon />آمار فصل جاری</h2>{stats.map((x) => (
      <div key={String(x.code)} className="panel facts" style={{ marginBottom: 10 }}>
        <div><small>رقابت</small><b>{compName(String(x.code), String(x.competition))}</b></div>
        <div><small>بازی</small><b>{x.played != null ? <CountUp to={Number(x.played)} /> : "—"}</b></div>
        <div><small>گل</small><b style={{ color: "var(--accent)" }}><CountUp to={Number(x.goals)} /></b></div>
        <div><small>پاس گل</small><b>{x.assists != null ? <CountUp to={Number(x.assists)} /> : "—"}</b></div>
        <div><small>پنالتی</small><b>{x.penalties != null ? <CountUp to={Number(x.penalties)} /> : "—"}</b></div>
      </div>))}</Reveal>}

    {honors.length > 0 && <Reveal><h2 className="sec"><TrophyIcon kind="league" id="hh" />افتخارات</h2>
      <div className="trophies">{honors.map((h, i) => {
        const icon = <TrophyIcon kind={h.kind} label={h.label} id={`h${i}`} />;
        return (
          <div key={i} className="trophy" data-kind={h.kind} style={{ ["--gc" as string]: GLOW[h.kind] }} title={h.years.length ? h.years.join("، ") : undefined}>
            {h.count > 1 && <span className="cnt">×{num(h.count)}</span>}
            <div className={`tstage ${h.img ? "hasimg" : ""}`}><i className="rays" /><i className="halo" /><i className="sp s1" /><i className="sp s2" /><i className="sp s3" />
              {h.img ? <TrophyImg src={h.img} alt={h.label} fallback={icon} /> : icon}</div>
            <b>{h.label}</b>
            {h.years.length > 0 && <small>{[...h.years].sort().slice(-3).map((y) => num(y).replace(/٬/g, "")).join("، ")}</small>}
          </div>);
      })}
      </div></Reveal>}

    {career.length > 0 && <Reveal><h2 className="sec"><FlameIcon />سوابق باشگاهی</h2>
      <div className="panel career">{career.map((c, i) => (
        <div className="crow" key={i}><span className="yr">{years(c)}</span>
          <span className="tm">{teamFa(c.team, null)}{c.goals != null && <span className="bar"><i style={{ ["--w" as string]: `${(c.goals / maxGoals) * 100}%` }} /></span>}</span>
          <span className="st">{c.apps != null ? <><b>{num(c.apps)}</b> بازی<br /></> : null}{c.goals != null ? <><b>{num(c.goals)}</b> گل</> : null}</span></div>))}</div>
      <p className="phoot">منبع سوابق و افتخارات: Wikidata (مجوز CC0)؛ عکس جام‌ها: ویکی‌مدیا کامنز. ممکن است ناقص یا قدیمی باشد.</p></Reveal>}

    {bio && <Reveal><h2 className="sec">دربارهٔ بازیکن</h2><div className="panel bio" lang={bio.lang} dir={bio.lang === "fa" ? "rtl" : "ltr"}>{bio.text}
      <footer dir="rtl">منبع: <a href={bio.url} target="_blank" rel="noopener noreferrer">ویکی‌پدیا ({bio.title})</a> — تحت مجوز CC BY-SA 4.0</footer></div></Reveal>}

    {news.length > 0 && <Reveal><h2 className="sec">خبرهایی دربارهٔ این بازیکن</h2><div className="panel">{news.map((n) => (
      <a key={String(n.id)} className="row" href={String(n.source_url)} target="_blank" rel="noopener noreferrer nofollow"><span>{String(n.title_fa ?? n.title)}<small>{String(n.source_name)} · {ago(String(n.published_at))}</small></span></a>))}</div></Reveal>}
    {!prof?.career.length && !honors.length && !prof?.imageUrl && <p className="muted" style={{ marginTop: 16, fontSize: 13 }}>سوابق، افتخارات و عکس این بازیکن هنوز در منبع آزاد (Wikidata) پیدا نشده یا هنوز دریافت نشده است.</p>}
  </>);
}
