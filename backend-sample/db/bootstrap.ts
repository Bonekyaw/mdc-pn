import fs from "fs";
import path from "path";

const ROOT = process.cwd();

function ensureEnv(): void {
  const envPath = path.join(ROOT, ".env");
  const examplePath = path.join(ROOT, ".env.example");

  if (fs.existsSync(envPath)) {
    return;
  }

  if (!fs.existsSync(examplePath)) {
    throw new Error("Missing .env.example; cannot create .env automatically.");
  }

  fs.copyFileSync(examplePath, envPath);
  console.log("Created .env from .env.example");
}

function ensureDirs(): void {
  fs.mkdirSync(path.join(ROOT, "data"), { recursive: true });
  fs.mkdirSync(path.join(ROOT, "uploads", "images"), { recursive: true });
}

/**
 * Idempotent local project setup:
 * - create .env from .env.example when missing
 * - create data/ and uploads/images/
 * - migrate schema and seed demo data only when the DB is empty
 */
export async function bootstrap(): Promise<void> {
  ensureEnv();
  ensureDirs();

  // Load env only after .env is guaranteed to exist.
  // Dynamic-import seed so dotenv/config inside the DB client runs afterward.
  const dotenv = await import("dotenv");
  dotenv.config();

  const { seed } = await import("./seed.js");
  await seed({ force: false });
}

const isDirectRun =
  typeof require !== "undefined" && require.main === module;

if (isDirectRun || process.argv[1]?.endsWith("bootstrap.ts")) {
  bootstrap()
    .then(() => {
      console.log("Project is ready. Run: npm run dev");
    })
    .catch((err) => {
      console.error("Bootstrap failed:", err);
      process.exit(1);
    });
}
