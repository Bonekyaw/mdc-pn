import { queryOne } from "../db/sql";
import type { UserRow } from "../db/types";

export const getUserById = async (id: number): Promise<UserRow | undefined> => {
  return queryOne<UserRow>(`SELECT * FROM "User" WHERE "id" = ?`, [id]);
};
