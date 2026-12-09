import type { RunResult } from "better-sqlite3";
import { getDb } from "./client";
import type { SqlValue } from "./types";

/** Allowed table names for dynamic helpers — never accept caller-supplied table names outside this set. */
const ALLOWED_TABLES = new Set([
  "User",
  "Otp",
  "Category",
  "Color",
  "Size",
  "Product",
  "ColorsOnProducts",
  "ProductsOnSizes",
  "Image",
  "ProductFavourite",
]);

function assertTable(table: string): void {
  if (!ALLOWED_TABLES.has(table)) {
    throw new Error(`Table "${table}" is not allowed`);
  }
}

function assertColumns(columns: string[], allowed: readonly string[]): void {
  for (const column of columns) {
    if (!allowed.includes(column)) {
      throw new Error(`Column "${column}" is not allowed`);
    }
  }
}

export function queryOne<T>(sql: string, params: SqlValue[] = []): T | undefined {
  return getDb().prepare(sql).get(...params) as T | undefined;
}

export function queryAll<T>(sql: string, params: SqlValue[] = []): T[] {
  return getDb().prepare(sql).all(...params) as T[];
}

export function run(sql: string, params: SqlValue[] = []): RunResult {
  return getDb().prepare(sql).run(...params);
}

export function insert(
  table: string,
  data: Record<string, SqlValue>,
  allowedColumns: readonly string[]
): number {
  assertTable(table);
  const columns = Object.keys(data);
  assertColumns(columns, allowedColumns);

  if (columns.length === 0) {
    throw new Error("insert requires at least one column");
  }

  const placeholders = columns.map(() => "?").join(", ");
  const quoted = columns.map((c) => `"${c}"`).join(", ");
  const sql = `INSERT INTO "${table}" (${quoted}) VALUES (${placeholders})`;
  const result = run(
    sql,
    columns.map((c) => data[c] ?? null)
  );
  return Number(result.lastInsertRowid);
}

/**
 * Safe partial update by id. Only columns in `allowedColumns` may be set.
 * Always refreshes updatedAt when that column is allowed.
 */
export function updateById(
  table: string,
  id: number,
  data: Record<string, SqlValue>,
  allowedColumns: readonly string[]
): void {
  assertTable(table);
  const columns = Object.keys(data);
  assertColumns(columns, allowedColumns);

  if (columns.length === 0) {
    return;
  }

  const sets = columns.map((c) => `"${c}" = ?`);
  if (allowedColumns.includes("updatedAt") && !columns.includes("updatedAt")) {
    sets.push(`"updatedAt" = datetime('now')`);
  }

  const sql = `UPDATE "${table}" SET ${sets.join(", ")} WHERE "id" = ?`;
  const params: SqlValue[] = [...columns.map((c) => data[c] ?? null), id];
  run(sql, params);
}
