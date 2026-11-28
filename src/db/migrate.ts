import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Client } from "@libsql/client";

export interface Migration { name: string; sql: string }

export async function migrateList(c: Client, list: Migration[]) {
  await c.execute("CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT (datetime('now')))");
  const done = new Set((await c.execute("SELECT name FROM _migrations")).rows.map((r) => String(r.name)));
  let applied = 0;
  for (const m of [...list].sort((a, b) => a.name.localeCompare(b.name))) {
    if (done.has(m.name)) continue;
    await c.executeMultiple(m.sql);
    await c.execute({ sql: "INSERT INTO _migrations(name) VALUES (?)", args: [m.name] });
    applied++;
  }
  return applied;
}
export async function migrate(c: Client, dir = join(process.cwd(), "src/db/migrations")) {
  const list = readdirSync(dir).filter((f) => f.endsWith(".sql")).map((name) => ({ name, sql: readFileSync(join(dir, name), "utf8") }));
  return migrateList(c, list);
}
