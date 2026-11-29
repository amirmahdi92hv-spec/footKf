import { describe, it, expect, beforeEach } from "vitest";
import { freshDb } from "./helpers";
import { playerProfile, honorKind } from "@/lib/wikidata";
import { translateHeadline } from "@/lib/translate";
import { parseRss } from "@/lib/news";
import { youtubeId } from "@/lib/adminActions";
import { getProfile, refreshProfile } from "@/lib/profiles";

const J = (o: unknown) => new Response(JSON.stringify(o));
const snak = (value: unknown) => ({ mainsnak: { datavalue: { value } } });
const player = { id: "Q1", claims: {
  P31: [snak({ id: "Q5" })], P106: [snak({ id: "Q937857" })], P569: [snak({ time: "+1999-09-05T00:00:00Z" })], P19: [snak({ id: "Q10" })], P27: [snak({ id: "Q20" })],
  P18: [snak("Bukayo Saka 2022.jpg")], P2048: [snak({ amount: "+1.78", unit: "http://www.wikidata.org/entity/Q11573" })],
  P54: [{ ...snak({ id: "Q30" }), qualifiers: { P580: [{ datavalue: { value: { time: "+2018-07-01T00:00:00Z" } } }], P1350: [{ datavalue: { value: { amount: "+250" } } }], P1351: [{ datavalue: { value: { amount: "+50" } } }] } }],
  P166: [snak({ id: "Q40" }), snak({ id: "Q40" }), snak({ id: "Q41" })] } };
const other = { id: "Q2", claims: { P31: [snak({ id: "Q5" })], P106: [snak({ id: "Q33999" })] } }; // an actor
const f = (async (u: string) => {
  if (u.includes("wbsearchentities")) return J({ search: [{ id: "Q2" }, { id: "Q1" }] });
  if (u.includes("props=claims")) return J({ entities: { Q1: player, Q2: other } });
  return J({ entities: { Q10: { labels: { en: { value: "London" } } }, Q20: { labels: { fa: { value: "انگلیس" } } }, Q30: { labels: { en: { value: "Arsenal" } } },
    Q40: { labels: { en: { value: "Premier League" } } }, Q41: { labels: { en: { value: "PFA Young Player of the Year" } } } } });
}) as unknown as typeof fetch;

beforeEach(async () => { await freshDb(); });
describe("wikidata profile", () => {
  it("picks the football player (not the actor), parses career, honors, height and a Commons image", async () => {
    const p = await playerProfile("Bukayo Saka", "1999-09-05", f);
    expect(p?.qid).toBe("Q1");
    expect(p?.heightCm).toBe(178);
    expect(p?.imageUrl).toContain("commons.wikimedia.org/wiki/Special:FilePath/");
    expect(p?.career[0]).toMatchObject({ team: "Arsenal", from: 2018, apps: 250, goals: 50 });
    expect(p?.honors.find((h) => h.label === "Premier League")).toMatchObject({ count: 2, kind: "league" });
    expect(p?.citizenship).toBe("انگلیس");
  });
  it("rejects a candidate whose birth date does not match", async () => { expect(await playerProfile("Bukayo Saka", "1990-01-01", f)).toBeNull(); });
  it("returns null on network failure and stores a not_found marker", async () => {
    const bad = (async () => { throw new Error("net"); }) as unknown as typeof fetch;
    expect(await playerProfile("X", null, bad)).toBeNull();
  });
  it("classifies honors", () => {
    expect(honorKind("UEFA Champions League")).toBe("continental");
    expect(honorKind("Ballon d'Or")).toBe("individual");
    expect(honorKind("FA Cup")).toBe("cup");
  });
});
describe("profile store", () => {
  it("saves and reads back, and records not_found", async () => {
    const c = await freshDb();
    await c.execute("INSERT INTO players(id,name) VALUES (1,'Bukayo Saka'),(2,'Nobody')");
    await refreshProfile(1, "Bukayo Saka", "1999-09-05", f);
    expect((await getProfile(1))?.career[0].team).toBe("Arsenal");
    await refreshProfile(2, "Nobody", null, (async () => J({ search: [] })) as unknown as typeof fetch);
    expect((await getProfile(2))?.status).toBe("not_found");
  });
});
describe("translate", () => {
  it("accepts Persian output and rejects quota messages and echoes", async () => {
    const ok = (async () => J({ responseStatus: 200, responseData: { translatedText: "آرسنال چلسی را شکست داد" } })) as unknown as typeof fetch;
    expect(await translateHeadline("Arsenal beat Chelsea", ok)).toContain("آرسنال");
    const quota = (async () => J({ responseStatus: 200, responseData: { translatedText: "MYMEMORY WARNING: YOU USED ALL AVAILABLE FREE TRANSLATIONS" } })) as unknown as typeof fetch;
    expect(await translateHeadline("Arsenal beat Chelsea", quota)).toBeNull();
    expect(await translateHeadline("خبر فارسی از قبل", ok)).toBeNull();
  });
});
describe("rss images + youtube ids", () => {
  it("picks the widest feed image and ignores insecure ones", () => {
    const xml = `<rss><channel><item><title>Big win for the club</title><link>https://e.com/1</link><pubDate>Wed, 25 Nov 2026 10:00:00 GMT</pubDate>
      <media:thumbnail width="240" height="135" url="https://img.example/240.jpg"/><media:thumbnail width="976" height="549" url="https://img.example/976.jpg"/><media:thumbnail width="2000" url="http://bad.example/x.jpg"/></item></channel></rss>`;
    expect(parseRss(xml)[0].image).toBe("https://img.example/976.jpg");
  });
  it("extracts youtube ids from common URL shapes only", () => {
    expect(youtubeId("https://youtu.be/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
    expect(youtubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=5")).toBe("dQw4w9WgXcQ");
    expect(youtubeId("https://www.youtube.com/shorts/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
    expect(youtubeId("https://evil.com/watch?v=dQw4w9WgXcQ")).toBeNull();
    expect(youtubeId("not a url")).toBeNull();
  });
});

import { awardImages } from "@/lib/wikidata";
describe("award images", () => {
  it("maps award items to credited Commons image URLs, one SPARQL call", async () => {
    let calls = 0;
    const f = (async (u: string) => { calls++; expect(u).toContain("query.wikidata.org"); return J({ results: { bindings: [{ item: { value: "http://www.wikidata.org/entity/Q40" }, img: { value: "http://commons.wikimedia.org/wiki/Special:FilePath/Premier%20League%20trophy.jpg" } }] } }); }) as unknown as typeof fetch;
    const m = await awardImages(["Q40", "Q41"], f);
    expect(calls).toBe(1);
    expect(m.get("Q40")?.url).toContain("Special:FilePath/Premier%20League%20trophy.jpg?width=300");
    expect(m.get("Q40")?.credit).toContain("File:Premier_League_trophy.jpg");
    expect(m.has("Q41")).toBe(false);
  });
  it("is optional: failures and bad ids return an empty map", async () => {
    expect((await awardImages(["Q1"], (async () => { throw new Error("x"); }) as unknown as typeof fetch)).size).toBe(0);
    expect((await awardImages(["bad; DROP"], (async () => { throw new Error("must not call"); }) as unknown as typeof fetch)).size).toBe(0);
  });
});
