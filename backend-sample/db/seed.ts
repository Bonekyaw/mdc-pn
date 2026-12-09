import * as bcrypt from "bcrypt";
import type Database from "better-sqlite3";
import { openDatabase } from "../src/db/client";
import { migrate } from "./migrate";

const categories = [
  { name: "Men", image: "man.png" },
  { name: "Women", image: "woman.png" },
  { name: "Teens", image: "teen.png" },
  { name: "Kids", image: "kid.png" },
  { name: "Babies", image: "baby.png" },
  { name: "Pets", image: "pet.png" },
];

const colors = [
  { name: "black", bgColor: "#000000" },
  { name: "blue", bgColor: "#2B4CC3" },
  { name: "purple", bgColor: "#6680C2" },
  { name: "white", bgColor: "#ffffff" },
];

const sizes = [
  { name: "XS" },
  { name: "S" },
  { name: "M" },
  { name: "L" },
  { name: "XL" },
  { name: "XXL" },
];

const productImages = [
  "pager1.png",
  "pager2.png",
  "pager3.png",
  "pager4.png",
];

const products = [
  {
    categoryId: 1,
    brand: "H&M",
    title: "Oversized Fit Printed Mesh T-Shirt",
    star: 4.9,
    quantity: 160,
    price: 295.5,
    discount: 550,
    image: "t1.png",
    description:
      "a long- or short-sleeved garment for the upper part of the body, usually lightweight and having a collar and a front opening.",
  },
  {
    categoryId: 1,
    brand: "H&M",
    title: "Loose Fit T-Shirt",
    star: 4.7,
    quantity: 201,
    price: 199.5,
    discount: 0,
    image: "t3.png",
    description:
      "a long- or short-sleeved garment for the upper part of the body, usually lightweight and having a collar and a front opening.",
  },
  {
    categoryId: 2,
    brand: "H&M",
    title: "Regular Fit Linen",
    star: 4.8,
    quantity: 127,
    price: 255,
    discount: 0,
    image: "t2.png",
    description:
      "a long- or short-sleeved garment for the upper part of the body, usually lightweight and having a collar and a front opening.",
  },
  {
    categoryId: 1,
    brand: "H&M",
    title: "DryMove Fit",
    star: 4.5,
    quantity: 234,
    price: 220,
    discount: 0,
    image: "t4.png",
    description:
      "a long- or short-sleeved garment for the upper part of the body, usually lightweight and having a collar and a front opening.",
  },
  {
    categoryId: 2,
    brand: "H&M",
    title: "Oversized Fit Printed Mesh T-Shirt",
    star: 4.9,
    quantity: 136,
    price: 295,
    discount: 550,
    image: "w1.png",
    description:
      "a long- or short-sleeved garment for the upper part of the body, usually lightweight and having a collar and a front opening.",
  },
  {
    categoryId: 2,
    brand: "H&M",
    title: "Regular Fit Linen",
    star: 4.8,
    quantity: 127,
    price: 255,
    discount: 0,
    image: "w2.png",
    description:
      "a long- or short-sleeved garment for the upper part of the body, usually lightweight and having a collar and a front opening.",
  },
  {
    categoryId: 1,
    brand: "H&M",
    title: "DryMove Fit",
    star: 4.5,
    quantity: 234,
    price: 220,
    discount: 0,
    image: "w4.png",
    description:
      "a long- or short-sleeved garment for the upper part of the body, usually lightweight and having a collar and a front opening.",
  },
  {
    categoryId: 1,
    brand: "H&M",
    title: "Loose Fit T-Shirt",
    star: 4.5,
    quantity: 234,
    price: 220,
    discount: 0,
    image: "w5.png",
    description:
      "a long- or short-sleeved garment for the upper part of the body, usually lightweight and having a collar and a front opening.",
  },
];

const colorsOnProducts = [
  { productId: 1, colorId: 1, stock: 1 },
  { productId: 1, colorId: 2, stock: 1 },
  { productId: 1, colorId: 3, stock: 0 },
  { productId: 1, colorId: 4, stock: 1 },
  { productId: 2, colorId: 1, stock: 1 },
  { productId: 2, colorId: 2, stock: 1 },
  { productId: 2, colorId: 3, stock: 1 },
  { productId: 2, colorId: 4, stock: 0 },
  { productId: 3, colorId: 1, stock: 1 },
  { productId: 3, colorId: 2, stock: 0 },
  { productId: 3, colorId: 3, stock: 1 },
  { productId: 3, colorId: 4, stock: 1 },
  { productId: 4, colorId: 1, stock: 0 },
  { productId: 4, colorId: 2, stock: 1 },
  { productId: 4, colorId: 3, stock: 1 },
  { productId: 4, colorId: 4, stock: 1 },
  { productId: 5, colorId: 1, stock: 1 },
  { productId: 5, colorId: 2, stock: 1 },
  { productId: 5, colorId: 3, stock: 0 },
  { productId: 5, colorId: 4, stock: 1 },
  { productId: 6, colorId: 1, stock: 1 },
  { productId: 6, colorId: 2, stock: 1 },
  { productId: 6, colorId: 3, stock: 1 },
  { productId: 6, colorId: 4, stock: 1 },
  { productId: 7, colorId: 1, stock: 1 },
  { productId: 7, colorId: 2, stock: 1 },
  { productId: 7, colorId: 3, stock: 0 },
  { productId: 7, colorId: 4, stock: 1 },
  { productId: 8, colorId: 1, stock: 1 },
  { productId: 8, colorId: 2, stock: 1 },
  { productId: 8, colorId: 3, stock: 1 },
  { productId: 8, colorId: 4, stock: 0 },
];

const productsOnSizes = [
  { productId: 1, sizeId: 1, stock: 1 },
  { productId: 1, sizeId: 2, stock: 1 },
  { productId: 1, sizeId: 3, stock: 0 },
  { productId: 1, sizeId: 4, stock: 1 },
  { productId: 1, sizeId: 5, stock: 1 },
  { productId: 1, sizeId: 6, stock: 1 },
  { productId: 2, sizeId: 1, stock: 1 },
  { productId: 2, sizeId: 2, stock: 0 },
  { productId: 2, sizeId: 3, stock: 1 },
  { productId: 2, sizeId: 4, stock: 1 },
  { productId: 2, sizeId: 5, stock: 1 },
  { productId: 2, sizeId: 6, stock: 1 },
  { productId: 3, sizeId: 1, stock: 1 },
  { productId: 3, sizeId: 2, stock: 1 },
  { productId: 3, sizeId: 3, stock: 1 },
  { productId: 3, sizeId: 4, stock: 1 },
  { productId: 3, sizeId: 5, stock: 1 },
  { productId: 3, sizeId: 6, stock: 0 },
  { productId: 4, sizeId: 1, stock: 1 },
  { productId: 4, sizeId: 2, stock: 1 },
  { productId: 4, sizeId: 3, stock: 0 },
  { productId: 4, sizeId: 4, stock: 1 },
  { productId: 4, sizeId: 5, stock: 1 },
  { productId: 4, sizeId: 6, stock: 1 },
  { productId: 5, sizeId: 1, stock: 1 },
  { productId: 5, sizeId: 2, stock: 1 },
  { productId: 5, sizeId: 3, stock: 1 },
  { productId: 5, sizeId: 4, stock: 1 },
  { productId: 5, sizeId: 5, stock: 0 },
  { productId: 5, sizeId: 6, stock: 1 },
  { productId: 6, sizeId: 1, stock: 1 },
  { productId: 6, sizeId: 2, stock: 0 },
  { productId: 6, sizeId: 3, stock: 1 },
  { productId: 6, sizeId: 4, stock: 1 },
  { productId: 6, sizeId: 5, stock: 1 },
  { productId: 6, sizeId: 6, stock: 1 },
  { productId: 7, sizeId: 1, stock: 1 },
  { productId: 7, sizeId: 2, stock: 1 },
  { productId: 7, sizeId: 3, stock: 1 },
  { productId: 7, sizeId: 4, stock: 1 },
  { productId: 7, sizeId: 5, stock: 1 },
  { productId: 7, sizeId: 6, stock: 1 },
  { productId: 8, sizeId: 1, stock: 1 },
  { productId: 8, sizeId: 2, stock: 1 },
  { productId: 8, sizeId: 3, stock: 1 },
  { productId: 8, sizeId: 4, stock: 1 },
  { productId: 8, sizeId: 5, stock: 1 },
  { productId: 8, sizeId: 6, stock: 0 },
];

function clearData(db: Database.Database): void {
  db.exec(`
    DELETE FROM "ProductFavourite";
    DELETE FROM "ColorsOnProducts";
    DELETE FROM "ProductsOnSizes";
    DELETE FROM "Image";
    DELETE FROM "Product";
    DELETE FROM "Color";
    DELETE FROM "Size";
    DELETE FROM "Category";
    DELETE FROM "Otp";
    DELETE FROM "User";
    DELETE FROM "sqlite_sequence";
  `);
}

export async function seed(options: { force?: boolean } = {}): Promise<void> {
  const force = options.force === true;

  // Ensure schema exists before seeding
  migrate();

  const db = openDatabase();
  try {
    const existing = db
      .prepare(`SELECT COUNT(*) AS count FROM "User"`)
      .get() as { count: number };

    if (!force && existing.count > 0) {
      console.log("Database already has data; skipping seed.");
      return;
    }

    console.log(force ? "Re-seeding database ..." : "Start seeding ...");
    clearData(db);

    const password = await bcrypt.hash("12345678", 10);

    const insertUser = db.prepare(`
      INSERT INTO "User" ("name", "phone", "password", "randToken")
      VALUES (?, ?, ?, ?)
    `);
    const userResult = insertUser.run(
      "Phone Nyo",
      "778661260",
      password,
      "xirj1izi88iisvh0mt6lr9efseef45frt"
    );
    console.log(`Created user with id: ${userResult.lastInsertRowid}`);

    const insertCategory = db.prepare(
      `INSERT INTO "Category" ("name", "image") VALUES (?, ?)`
    );
    for (const category of categories) {
      const r = insertCategory.run(category.name, category.image);
      console.log(`Created category with id: ${r.lastInsertRowid}`);
    }

    const insertColor = db.prepare(
      `INSERT INTO "Color" ("name", "bgColor") VALUES (?, ?)`
    );
    for (const color of colors) {
      const r = insertColor.run(color.name, color.bgColor);
      console.log(`Created color with id: ${r.lastInsertRowid}`);
    }

    const insertSize = db.prepare(`INSERT INTO "Size" ("name") VALUES (?)`);
    for (const size of sizes) {
      const r = insertSize.run(size.name);
      console.log(`Created size with id: ${r.lastInsertRowid}`);
    }

    const insertProduct = db.prepare(`
      INSERT INTO "Product"
        ("brand", "title", "star", "quantity", "price", "discount", "image", "description", "categoryId")
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insertImage = db.prepare(
      `INSERT INTO "Image" ("image", "productId") VALUES (?, ?)`
    );

    for (const product of products) {
      const r = insertProduct.run(
        product.brand,
        product.title,
        product.star,
        product.quantity,
        product.price,
        product.discount,
        product.image,
        product.description,
        product.categoryId
      );
      const productId = Number(r.lastInsertRowid);
      console.log(`Created product with id: ${productId}`);
      for (const image of productImages) {
        insertImage.run(image, productId);
      }
    }

    const insertColorProduct = db.prepare(`
      INSERT INTO "ColorsOnProducts" ("colorId", "productId", "stock")
      VALUES (?, ?, ?)
    `);
    for (const row of colorsOnProducts) {
      insertColorProduct.run(row.colorId, row.productId, row.stock);
      console.log(
        `Created color-product relationship with colorId: ${row.colorId} and productId: ${row.productId}`
      );
    }

    const insertSizeProduct = db.prepare(`
      INSERT INTO "ProductsOnSizes" ("sizeId", "productId", "stock")
      VALUES (?, ?, ?)
    `);
    for (const row of productsOnSizes) {
      insertSizeProduct.run(row.sizeId, row.productId, row.stock);
      console.log(
        `Created product-size relationship with sizeId: ${row.sizeId} and productId: ${row.productId}`
      );
    }

    console.log("Seeding finished.");
  } finally {
    db.close();
  }
}

const isDirectRun =
  typeof require !== "undefined" && require.main === module;

if (isDirectRun || process.argv[1]?.endsWith("seed.ts")) {
  // Explicit `npm run db:seed` always resets demo data
  seed({ force: true }).catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
  });
}
