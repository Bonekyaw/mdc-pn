import { queryAll, queryOne, run } from "../db/sql";
import type {
  ColorRow,
  ImageRow,
  ProductRow,
  SizeRow,
  SqlValue,
} from "../db/types";

export interface ProductListItem {
  id: number;
  brand: string;
  title: string;
  star: number;
  quantity: number;
  price: number;
  discount: number | null;
  image: string;
  categoryId: number;
  users: Array<{ id: number }>;
}

export interface ProductDetail extends ProductRow {
  colors: Array<{ color: ColorRow }>;
  sizes: Array<{ size: SizeRow }>;
  users: Array<{ id: number }>;
  images: Array<{ id: number; image: string }>;
}

interface ProductListOptions {
  limit: number;
  cursor?: number;
  categoryId?: number;
  userId: number;
}

export const getAllProducts = async (
  options: ProductListOptions
): Promise<ProductListItem[]> => {
  const { limit, cursor, categoryId, userId } = options;
  const params: SqlValue[] = [userId];
  const conditions: string[] = [];

  if (cursor !== undefined) {
    conditions.push(`p."id" < ?`);
    params.push(cursor);
  }

  if (categoryId !== undefined) {
    conditions.push(`p."categoryId" = ?`);
    params.push(categoryId);
  }

  const where =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  params.push(limit);

  const rows = queryAll<
    ProductListItem & { favouriteUserId: number | null }
  >(
    `
    SELECT
      p."id",
      p."brand",
      p."title",
      p."star",
      p."quantity",
      p."price",
      p."discount",
      p."image",
      p."categoryId",
      pf."userId" AS "favouriteUserId"
    FROM "Product" p
    LEFT JOIN "ProductFavourite" pf
      ON pf."productId" = p."id" AND pf."userId" = ?
    ${where}
    ORDER BY p."id" DESC
    LIMIT ?
    `,
    params
  );

  return rows.map(({ favouriteUserId, ...product }) => ({
    ...product,
    users: favouriteUserId ? [{ id: favouriteUserId }] : [],
  }));
};

export const getProductById = async (
  productId: number,
  userId: number
): Promise<ProductDetail | undefined> => {
  const product = queryOne<ProductRow>(
    `SELECT * FROM "Product" WHERE "id" = ?`,
    [productId]
  );

  if (!product) {
    return undefined;
  }

  const colors = queryAll<{
    id: number;
    name: string;
    bgColor: string;
  }>(
    `
    SELECT c."id", c."name", c."bgColor"
    FROM "ColorsOnProducts" cp
    INNER JOIN "Color" c ON c."id" = cp."colorId"
    WHERE cp."productId" = ?
    ORDER BY c."id" ASC
    `,
    [productId]
  );

  const sizes = queryAll<{ id: number; name: string }>(
    `
    SELECT s."id", s."name"
    FROM "ProductsOnSizes" ps
    INNER JOIN "Size" s ON s."id" = ps."sizeId"
    WHERE ps."productId" = ?
    ORDER BY s."id" ASC
    `,
    [productId]
  );

  const images = queryAll<Pick<ImageRow, "id" | "image">>(
    `
    SELECT "id", "image"
    FROM "Image"
    WHERE "productId" = ?
    ORDER BY "id" ASC
    `,
    [productId]
  );

  const favourite = queryOne<{ userId: number }>(
    `
    SELECT "userId"
    FROM "ProductFavourite"
    WHERE "productId" = ? AND "userId" = ?
    `,
    [productId, userId]
  );

  return {
    ...product,
    colors: colors.map((color) => ({ color })),
    sizes: sizes.map((size) => ({ size })),
    images,
    users: favourite ? [{ id: favourite.userId }] : [],
  };
};

export const addProductToFavourite = async (
  productId: number,
  userId: number
): Promise<{ id: number }> => {
  run(
    `
    INSERT OR IGNORE INTO "ProductFavourite" ("productId", "userId")
    VALUES (?, ?)
    `,
    [productId, userId]
  );
  return { id: userId };
};

export const removeProductFromFavourite = async (
  productId: number,
  userId: number
): Promise<{ id: number }> => {
  run(
    `
    DELETE FROM "ProductFavourite"
    WHERE "productId" = ? AND "userId" = ?
    `,
    [productId, userId]
  );
  return { id: userId };
};
