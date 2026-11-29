"use client";
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (<html lang="fa" dir="rtl"><body style={{ background: "#060b16", color: "#eaf0fb", fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, textAlign: "center" }}>
    <div><h1>FootKf</h1><p>مشکلی پیش آمد. دوباره امتحان کنید.</p><button onClick={reset} style={{ padding: "10px 24px", borderRadius: 10, border: 0, background: "#22d38a", fontWeight: 800 }}>تلاش دوباره</button></div></body></html>);
}
