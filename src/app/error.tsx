"use client";
export default function PageError({ reset }: { error: Error; reset: () => void }) {
  return (<div className="state panel" style={{ marginTop: 40 }}><b>مشکلی پیش آمد</b>این صفحه الان بارگذاری نشد. دوباره امتحان کنید.
    <div style={{ marginTop: 14 }}><button className="btn primary" onClick={reset}>تلاش دوباره</button> <a className="btn" href="/">صفحهٔ اصلی</a></div></div>);
}
