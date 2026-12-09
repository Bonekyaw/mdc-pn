import fs from "fs";
import path from "path";
import type Database from "better-sqlite3";
import { openDatabase } from "../src/db/client";

const MIGRATIONS_DIR = path.join(__dirname, "migrations");

function ensureMigrationsTable(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS "_migrations" (
      "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
      "name" TEXT NOT NULL UNIQUE,
      "applied_at" TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

function getAppliedMigrations(db: Database.Database): Set<string> {
  const rows = db
    .prepare(`SELECT "name" FROM "_migrations" ORDER BY "id"`)
    .all() as Array<{ name: string }>;
  return new Set(rows.map((r) => r.name));
}

export function migrate(): void {
  const db = openDatabase();
  try {
    ensureMigrationsTable(db);
    const applied = getAppliedMigrations(db);

    const files = fs
      .readdirSync(MIGRATIONS_DIR)
      .filter((f) => f.endsWith(".sql"))
      .sort();

    if (files.length === 0) {
      console.log("No migration files found.");
      return;
    }

    for (const file of files) {
      if (applied.has(file)) {
        console.log(`Skip (already applied): ${file}`);
        continue;
      }

      const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), "utf8");
      const apply = db.transaction(() => {
        db.exec(sql);
        db.prepare(`INSERT INTO "_migrations" ("name") VALUES (?)`).run(file);
      });

      apply();
      console.log(`Applied: ${file}`);
    }

    console.log("Migrations complete.");
  } finally {
    db.close();
  }
}

const isDirectRun =
  typeof require !== "undefined" && require.main === module;

if (isDirectRun || process.argv[1]?.endsWith("migrate.ts")) {
  try {
    migrate();
  } catch (err) {
    console.error("Migration failed:", err);
    process.exit(1);
  }
}
