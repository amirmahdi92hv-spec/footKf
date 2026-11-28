import { BallMark } from "@/components/Brand";
export const metadata = { title: "دربارهٔ فوت‌کی‌اف", description: "فوت‌کی‌اف؛ نتایج زنده، جدول و آمار فوتبال به زبان فارسی." };
export default function About() {
  return (<><h1>دربارهٔ فوت‌کی‌اف</h1>
    <div className="panel pad about rise">
      <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}><div className="avatar-demo"><BallMark spin id="ab" /></div>
        <div><b style={{ fontSize: 22 }}>FootKf · فوت‌کی‌اف</b><p style={{ margin: "4px 0 0" }}>نتایج زنده، جدول لیگ‌ها و آمار فوتبال، به فارسی.</p></div></div>
      <p>داده‌های بازی و جدول از منبع football-data.org می‌آید و در پلن رایگان ممکن است چند دقیقه تأخیر داشته باشد. مشخصات، سوابق و افتخارات بازیکنان از Wikidata (مجوز CC0)، متن معرفی از ویکی‌پدیا (مجوز CC BY-SA) و عکس‌ها از ویکی‌مدیا کامنز با ذکر منبع است. اخبار فقط شامل عنوان و پیوند به منبع اصلی است و ترجمهٔ عنوان‌ها ماشینی است.</p>
      <p>نقل‌وانتقال‌های تأییدشده با ذکر منبع ثبت می‌شوند؛ شایعه‌ها همیشه با برچسب «تأییدنشده» و جدا نمایش داده می‌شوند.</p>
      <p><a className="btn" href="/brand/footkf-avatar.png" download>دانلود آواتار پروفایل</a> <a className="btn" href="/brand/footkf-logo.svg" download>دانلود لوگو (SVG)</a></p>
    </div></>);
}
