// Player profile from Wikidata (CC0) + images from Wikimedia Commons (free licenses, credited via link). Server-side only.
export interface CareerRow { team: string; from: number | null; to: number | null; apps: number | null; goals: number | null }
export interface HonorRow { label: string; count: number; years: number[]; kind: "league" | "cup" | "continental" | "individual" | "other"; img?: string | null; imgCredit?: string | null }
export interface Profile {
  qid: string; imageUrl: string | null; imageCreditUrl: string | null; heightCm: number | null;
  birthPlace: string | null; citizenship: string | null; career: CareerRow[]; honors: HonorRow[];
}
type F = typeof fetch;
const API = "https://www.wikidata.org/w/api.php";

async function wd(f: F, params: Record<string, string>) {
  const qs = new URLSearchParams({ format: "json", origin: "*", ...params });
  try {
    const r = await f(`${API}?${qs}`, { signal: AbortSignal.timeout(5000), headers: { "User-Agent": "FootKf/1.0 (football info site)" }, next: { revalidate: 86400 } } as RequestInit);
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

type Claim = { mainsnak?: { datavalue?: { value?: any } }; qualifiers?: Record<string, { datavalue?: { value?: any } }[]> };
const claims = (e: any, p: string): Claim[] => e?.claims?.[p] ?? [];
const ids = (e: any, p: string): string[] => claims(e, p).map((c) => c.mainsnak?.datavalue?.value?.id).filter(Boolean);
const year = (v: any): number | null => { const m = typeof v?.time === "string" ? v.time.match(/^[+-]?(\d{4})/) : null; return m ? Number(m[1]) : null; };
const qYear = (c: Claim, p: string) => year(c.qualifiers?.[p]?.[0]?.datavalue?.value);
const qNum = (c: Claim, p: string) => { const a = c.qualifiers?.[p]?.[0]?.datavalue?.value?.amount; return a != null ? Math.round(Number(a)) : null; };

/** One SPARQL request returns the trophy photo (P18) or logo (P154) for every award item. Images come from Wikimedia Commons (credited by link). */
export async function awardImages(qids: string[], f: F = fetch): Promise<Map<string, { url: string; credit: string }>> {
  const out = new Map<string, { url: string; credit: string }>();
  const ids = qids.filter((q) => /^Q\d+$/.test(q)).slice(0, 60);
  if (!ids.length) return out;
  const q = `SELECT ?item ?img WHERE { VALUES ?item { ${ids.map((i) => `wd:${i}`).join(" ")} } OPTIONAL { ?item wdt:P18 ?a } OPTIONAL { ?item wdt:P154 ?l } BIND(COALESCE(?a, ?l) AS ?img) FILTER(BOUND(?img)) }`;
  try {
    const r = await f(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(6000), headers: { "User-Agent": "FootKf/1.0 (football info site)", Accept: "application/sparql-results+json" }, next: { revalidate: 86400 } } as RequestInit);
    if (!r.ok) return out;
    const j = await r.json();
    for (const b of j?.results?.bindings ?? []) {
      const id = String(b.item?.value ?? "").split("/").pop() ?? "", raw = String(b.img?.value ?? "");
      const m = raw.match(/Special:FilePath\/(.+)$/);
      if (!id || !m || out.has(id)) continue;
      const file = decodeURIComponent(m[1]);
      out.set(id, { url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=300`, credit: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}` });
    }
  } catch { /* images are optional */ }
  return out;
}

export function honorKind(label: string): HonorRow["kind"] {
  const l = label.toLowerCase();
  if (/ballon|golden (boot|ball|glove|shoe)|player of the (year|season|month)|top scorer|young player|team of the/.test(l)) return "individual";
  if (/champions league|europa|conference league|world cup|european championship|euro |copa|nations league|club world|supercup|super cup/.test(l)) return "continental";
  if (/premier league|la liga|serie a|bundesliga|ligue 1|eredivisie|primeira|championship|league/.test(l)) return "league";
  if (/cup|trophy|shield|copa del|coupe|pokal|coppa/.test(l)) return "cup";
  return "other";
}

export async function playerProfile(name: string, birthDate: string | null, f: F = fetch): Promise<Profile | null> {
  const s = await wd(f, { action: "wbsearchentities", search: name, language: "en", type: "item", limit: "6" });
  const cand: string[] = (s?.search ?? []).map((x: any) => x.id).filter(Boolean);
  if (!cand.length) return null;
  const ents = await wd(f, { action: "wbgetentities", ids: cand.join("|"), props: "claims", languages: "en" });
  if (!ents?.entities) return null;
  const pick = cand.map((id) => ents.entities[id]).find((e) => {
    if (!e || !ids(e, "P31").includes("Q5") || !ids(e, "P106").includes("Q937857")) return false; // human + association football player
    if (!birthDate) return true;
    const bd = claims(e, "P569")[0]?.mainsnak?.datavalue?.value?.time;
    return typeof bd === "string" ? bd.replace(/^\+/, "").slice(0, 10) === birthDate.slice(0, 10) : true;
  });
  if (!pick) return null;

  // labels for every referenced item (teams, awards, places, countries)
  const need = new Set<string>();
  for (const id of [...ids(pick, "P19"), ...ids(pick, "P27")]) need.add(id);
  const careerClaims = claims(pick, "P54"), awardClaims = claims(pick, "P166");
  careerClaims.forEach((c) => { const id = c.mainsnak?.datavalue?.value?.id; if (id) need.add(id); });
  awardClaims.forEach((c) => { const id = c.mainsnak?.datavalue?.value?.id; if (id) need.add(id); });
  const labels = new Map<string, string>();
  const list = [...need];
  for (let i = 0; i < list.length && i < 150; i += 50) {
    const r = await wd(f, { action: "wbgetentities", ids: list.slice(i, i + 50).join("|"), props: "labels", languages: "fa|en" });
    for (const [id, e] of Object.entries<any>(r?.entities ?? {})) { const l = e?.labels?.fa?.value ?? e?.labels?.en?.value; if (l) labels.set(id, l); }
  }
  const lab = (id?: string) => (id ? labels.get(id) ?? null : null);

  const career: CareerRow[] = careerClaims.map((c) => ({
    team: lab(c.mainsnak?.datavalue?.value?.id) ?? "", from: qYear(c, "P580"), to: qYear(c, "P582"), apps: qNum(c, "P1350"), goals: qNum(c, "P1351"),
  })).filter((r) => r.team).sort((a, b) => (a.from ?? 9999) - (b.from ?? 9999));

  const imgs = await awardImages([...new Set(awardClaims.map((c) => c.mainsnak?.datavalue?.value?.id).filter(Boolean))] as string[], f);
  const byAward = new Map<string, HonorRow>();
  for (const c of awardClaims) {
    const id = c.mainsnak?.datavalue?.value?.id; const label = lab(id); if (!id || !label) continue;
    const row = byAward.get(id) ?? { label, count: 0, years: [], kind: honorKind(label), img: imgs.get(id)?.url ?? null, imgCredit: imgs.get(id)?.credit ?? null };
    row.count++; const y = qYear(c, "P585"); if (y) row.years.push(y);
    byAward.set(id, row);
  }
  const rank = { continental: 0, league: 1, cup: 2, individual: 3, other: 4 } as const;
  const honors = [...byAward.values()].sort((a, b) => rank[a.kind] - rank[b.kind] || b.count - a.count).slice(0, 40);

  const file = claims(pick, "P18")[0]?.mainsnak?.datavalue?.value;
  const h = claims(pick, "P2048")[0]?.mainsnak?.datavalue?.value;
  let heightCm: number | null = null;
  if (h?.amount) { const n = Number(h.amount); heightCm = String(h.unit).endsWith("Q11573") ? Math.round(n * 100) : String(h.unit).endsWith("Q174728") ? Math.round(n) : null; if (heightCm && (heightCm < 140 || heightCm > 230)) heightCm = null; }
  return {
    qid: pick.id, imageUrl: typeof file === "string" ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=480` : null,
    imageCreditUrl: typeof file === "string" ? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}` : null,
    heightCm, birthPlace: lab(ids(pick, "P19")[0]), citizenship: lab(ids(pick, "P27")[0]), career, honors,
  };
}
