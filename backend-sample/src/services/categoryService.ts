import { queryAll } from "../db/sql";
import type { CategoryRow } from "../db/types";

export const getAllCategories = async (): Promise<CategoryRow[]> => {
  return queryAll<CategoryRow>(`SELECT * FROM "Category" ORDER BY "id" ASC`);
};
