import { newsWithImages } from "@/lib/queries";
import { Empty } from "@/components/MatchList";
import { Reveal } from "@/components/Reveal";
import { ago } from "@/lib/format";
export const dynamic = "force-dynamic";
export const metadata = { title: "اخبار فوتبال", description: "آخرین تیترهای فوتبال با پیوند به منبع اصلی." };

export default async function News() {
  const rows = await newsWithImages(40);
  return (<><h1>اخبار فوتبال</h1>
    <p className="muted" style={{ marginTop: -6, fontSize: 13 }}>فقط تیتر و عکس شاخص همراه با پیوند به منبع اصلی. ترجمهٔ تیترها ماشینی است.</p>
    {rows.length ? <div className="grid2" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>{rows.map((n, i) => (
      <Reveal key={String(n.id)} delay={(i % 6) * 60}><a className="ncard" style={{ flex: "none", display: "grid" }} href={String(n.source_url)} target="_blank" rel="noopener noreferrer nofollow">
        <div className="nimg">{n.image_url ? <img src={String(n.image_url)} alt="" loading="lazy" referrerPolicy="no-referrer" /> : null}<span className="ngrad" /><span className="nsrc">{String(n.source_name)}</span></div>
        <div className="nbody"><b>{String(n.title_fa ?? n.title)}</b>{n.title_fa ? <small dir="ltr" style={{ textAlign: "start" }}>{String(n.title)}</small> : null}<small>{ago(String(n.published_at))}{n.title_fa ? " · ترجمهٔ ماشینی" : ""}{n.category === "transfer" ? " · تأییدنشده" : ""}</small></div></a></Reveal>))}</div>
      : <Empty title="خبری ثبت نشده" hint="اخبار با هر بار به‌روزرسانی خودکار دریافت می‌شوند." />}</>);
}
