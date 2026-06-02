import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import pg from "pg";

const { Pool } = pg;
const __dirname = dirname(fileURLToPath(import.meta.url));
const schemaPath = join(__dirname, "../infrastructure/database/schema.sql");

const databaseUrl =
  process.env.DATABASE_URL ?? "postgresql://cariman:cariman@localhost:5432/cariman";

async function migrate() {
  const pool = new Pool({ connectionString: databaseUrl });
  const sql = readFileSync(schemaPath, "utf8");
  await pool.query(sql);
  console.log("Database migration completed.");
  await pool.end();
}

migrate().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
