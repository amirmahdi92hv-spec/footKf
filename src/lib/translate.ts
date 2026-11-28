// Machine translation of short headlines via the MyMemory public API (free tier, limited quota). Always shown as "machine translated".
type F = typeof fetch;
const FA = /[\u0600-\u06FF]/;
export async function translateHeadline(text: string, f: F = fetch): Promise<string | null> {
  if (text.length < 8 || FA.test(text)) return null;
  const email = process.env.MYMEMORY_EMAIL ? `&de=${encodeURIComponent(process.env.MYMEMORY_EMAIL)}` : "";
  try {
    const r = await f(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 300))}&langpair=en|fa${email}`, { signal: AbortSignal.timeout(6000) });
    if (!r.ok) return null;
    const j = await r.json();
    const out = String(j?.responseData?.translatedText ?? "").trim();
    // reject quota messages, echoes and non-Persian output
    if (j?.responseStatus !== 200 || !FA.test(out) || /MYMEMORY|WARNING|QUERY LENGTH/i.test(out) || out === text) return null;
    return out.slice(0, 300);
  } catch { return null; }
}
