import { Pool, PoolClient, QueryResult, QueryResultRow } from "pg";
import { Logger } from "../logger/logger";

let pool: Pool | null = null;

export function createPgPool(databaseUrl: string | undefined, logger: Logger): Pool | null {
  if (!databaseUrl) {
    logger.warn("DATABASE_URL not set; using in-memory stores");
    return null;
  }
  if (!pool) {
    pool = new Pool({
      connectionString: databaseUrl,
      max: 20,
      idleTimeoutMillis: 30000
    });
    pool.on("error", (err) => logger.error("Postgres pool error", { message: err.message }));
  }
  return pool;
}

export function getPgPool(): Pool | null {
  return pool;
}

export async function pgQuery<T extends QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  if (!pool) {
    throw new Error("Database pool not initialized");
  }
  return pool.query<T>(text, params);
}

export async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  if (!pool) throw new Error("Database pool not initialized");
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
