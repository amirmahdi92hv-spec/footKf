import { SettingsPanel } from "@/components/SettingsPanel";
export const metadata = { title: "تنظیمات", robots: { index: false, follow: true } };
export default function Settings() {
  return (<><h1>تنظیمات</h1><p className="muted" style={{ marginTop: -6 }}>همه‌ی تنظیمات فقط روی همین مرورگر ذخیره می‌شوند و اطلاعات شخصی‌ای جمع‌آوری نمی‌شود.</p><SettingsPanel /></>);
}
