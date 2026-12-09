import { seed } from "./seed";
import fs from "fs";
import path from "path";

function ensureEnvAndDirs(): void {
  const root = process.cwd();
  const envPath = path.join(root, ".env");
  const examplePath = path.join(root, ".env.example");

  if (!fs.existsSync(envPath) && fs.existsSync(examplePath)) {
    fs.copyFileSync(examplePath, envPath);
    console.log("Created .env from .env.example");
  }

  fs.mkdirSync(path.join(root, "data"), { recursive: true });
  fs.mkdirSync(path.join(root, "uploads", "images"), { recursive: true });
}

async function setup(): Promise<void> {
  console.log("=== Database setup (force re-seed) ===\n");
  ensureEnvAndDirs();
  await seed({ force: true });
  console.log("\n=== Setup complete. You can run: npm run dev ===");
}

setup().catch((err) => {
  console.error("Setup failed:", err);
  process.exit(1);
});
