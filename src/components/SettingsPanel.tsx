"use client";
import { useEffect, useState } from "react";

interface S { accent: string; amoled: boolean; fs: "md" | "lg"; motion: boolean; bg: "stadium" | "min" }
const DEF: S = { accent: "green", amoled: false, fs: "md", motion: true, bg: "stadium" };
const ACC: [string, string, string][] = [["green", "#22d38a", "سبز"], ["blue", "#4aa8ff", "آبی"], ["orange", "#ff9f43", "نارنجی"], ["purple", "#b48cff", "بنفش"]];

function apply(s: S) {
  const d = document.documentElement;
  s.accent === "green" ? delete d.dataset.accent : (d.dataset.accent = s.accent);
  s.amoled ? (d.dataset.amoled = "1") : delete d.dataset.amoled;
  s.fs === "lg" ? (d.dataset.fs = "lg") : delete d.dataset.fs;
  s.motion ? delete d.dataset.motion : (d.dataset.motion = "off");
  s.bg === "min" ? (d.dataset.bg = "min") : delete d.dataset.bg;
}
const Sw = ({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) => <button className="switch" role="switch" aria-checked={on} aria-label={label} onClick={() => set(!on)} />;

export function SettingsPanel() {
  const [s, setS] = useState<S>(DEF);
  const [favs, setFavs] = useState(0);
  useEffect(() => { try { setS({ ...DEF, ...JSON.parse(localStorage.getItem("fk_settings") ?? "{}") }); setFavs(JSON.parse(localStorage.getItem("fk_fav_teams") ?? "[]").length); } catch { /* defaults */ } }, []);
  const up = (p: Partial<S>) => { const n = { ...s, ...p }; setS(n); apply(n); try { localStorage.setItem("fk_settings", JSON.stringify(n)); } catch { /* storage blocked */ } };
  return (
    <div className="panel">
      <div className="setrow"><span><b>رنگ تم</b><small>رنگ اصلی دکمه‌ها و تأکیدها</small></span>
        <span className="swatches">{ACC.map(([k, c, n]) => <button key={k} className="sw" style={{ background: c }} aria-label={n} aria-pressed={s.accent === k} onClick={() => up({ accent: k })} />)}</span></div>
      <div className="setrow"><span><b>پس‌زمینهٔ مشکی کامل</b><small>مناسب نمایشگرهای AMOLED و صرفه‌جویی باتری</small></span><Sw on={s.amoled} set={(v) => up({ amoled: v })} label="مشکی کامل" /></div>
      <div className="setrow"><span><b>پس‌زمینهٔ ورزشگاه</b><small>خاموش کردنش صفحه را ساده و سبک‌تر می‌کند</small></span><Sw on={s.bg === "stadium"} set={(v) => up({ bg: v ? "stadium" : "min" })} label="پس‌زمینهٔ ورزشگاه" /></div>
      <div className="setrow"><span><b>انیمیشن‌ها</b><small>خاموش کردن حرکت‌ها برای گوشی‌های ضعیف یا راحتی چشم</small></span><Sw on={s.motion} set={(v) => up({ motion: v })} label="انیمیشن" /></div>
      <div className="setrow"><span><b>اندازهٔ بزرگ‌تر نوشته‌ها</b><small>خواناتر برای همه‌ی صفحه‌ها</small></span><Sw on={s.fs === "lg"} set={(v) => up({ fs: v ? "lg" : "md" })} label="نوشتهٔ بزرگ" /></div>
      <div className="setrow"><span><b>تیم‌های مورد علاقه</b><small>{favs} تیم ذخیره شده (فقط روی همین دستگاه)</small></span>
        <button className="btn" onClick={() => { try { localStorage.removeItem("fk_fav_teams"); } catch { /* ignore */ } setFavs(0); }}>پاک کردن</button></div>
      <div className="setrow"><span><b>بازنشانی تنظیمات</b><small>برگشت به حالت پیش‌فرض</small></span><button className="btn" onClick={() => up(DEF)}>بازنشانی</button></div>
    </div>
  );
}
