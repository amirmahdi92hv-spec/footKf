import { db } from "@/db/client";
import { playerProfile, type Profile, type CareerRow, type HonorRow } from "./wikidata";

export interface StoredProfile extends Omit<Profile, "qid"> { qid: string | null; status: "ok" | "not_found"; fetchedAt: string }
const DAY = 864e5;

/** Never throws: before migration 0005 is applied the table does not exist and callers just get null. */
export async function getProfile(playerId: number): Promise<StoredProfile | null> {
  try {
    const r = (await db().execute({ sql: "SELECT * FROM player_profiles WHERE player_id=?", args: [playerId] })).rows[0];
    if (!r) return null;
    return { qid: r.qid ? String(r.qid) : null, imageUrl: (r.image_url as string | null) ?? null, imageCreditUrl: (r.image_credit_url as string | null) ?? null,
      heightCm: r.height_cm != null ? Number(r.height_cm) : null, birthPlace: (r.birth_place as string | null) ?? null, citizenship: (r.citizenship as string | null) ?? null,
      career: JSON.parse(String(r.career_json ?? "[]")) as CareerRow[], honors: JSON.parse(String(r.honors_json ?? "[]")) as HonorRow[],
      status: r.status as "ok" | "not_found", fetchedAt: String(r.fetched_at) };
  } catch { return null; }
}
/** Profiles saved before trophy images existed (no `img` key on any honor) are refreshed once. */
const needsImages = (p: StoredProfile) => p.status === "ok" && p.honors.length > 0 && p.honors.every((h) => h.img === undefined);
export const isStale = (p: StoredProfile | null) => !p || needsImages(p) || Date.now() - new Date(p.fetchedAt).getTime() > (p.status === "ok" ? 30 : 7) * DAY;

export async function refreshProfile(playerId: number, name: string, birthDate: string | null, f: typeof fetch = fetch): Promise<StoredProfile | null> {
  const prof = await playerProfile(name, birthDate, f);
  const now = new Date().toISOString();
  try {
    await db().execute({
      sql: `INSERT INTO player_profiles(player_id, qid, image_url, image_credit_url, height_cm, birth_place, citizenship, career_json, honors_json, fetched_at, status)
            VALUES (?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(player_id) DO UPDATE SET qid=excluded.qid, image_url=excluded.image_url, image_credit_url=excluded.image_credit_url,
            height_cm=excluded.height_cm, birth_place=excluded.birth_place, citizenship=excluded.citizenship, career_json=excluded.career_json, honors_json=excluded.honors_json,
            fetched_at=excluded.fetched_at, status=excluded.status`,
      args: [playerId, prof?.qid ?? null, prof?.imageUrl ?? null, prof?.imageCreditUrl ?? null, prof?.heightCm ?? null, prof?.birthPlace ?? null, prof?.citizenship ?? null,
        JSON.stringify(prof?.career ?? []), JSON.stringify(prof?.honors ?? []), now, prof ? "ok" : "not_found"],
    });
  } catch { return null; }
  return getProfile(playerId);
}
