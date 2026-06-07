import { globSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "drizzle-kit";

const [dbPath] = globSync("./state/v3/d1/**/*.sqlite", {
  cwd: ".wrangler",
  exclude: ["**/metadata.sqlite"],
});
if (!dbPath)
  throw new Error(
    'Local D1 database not found. Run "wrangler d1 migrations apply expo-server-deps-leak --local" first.',
  );
const dbUrl = join(".wrangler", dbPath);

export default defineConfig({
  dbCredentials: { url: dbUrl },
  dialect: "sqlite",
  schema: "./src/database/schema.ts",
  out: "./drizzle",
  strict: true,
});
