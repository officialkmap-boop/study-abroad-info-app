import "server-only";

import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from "pg";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const maxConnections = Number.parseInt(process.env.DATABASE_POOL_MAX ?? "8", 10);

type GlobalDatabase = typeof globalThis & {
  __studyJatraPool?: Pool;
};

const globalDatabase = globalThis as GlobalDatabase;

function createPool() {
  if (!databaseUrl) {
    return null;
  }

  return new Pool({
    connectionString: databaseUrl,
    max: Number.isFinite(maxConnections) && maxConnections > 0 ? maxConnections : 8,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
    ssl:
      process.env.DATABASE_SSL === "true"
        ? { rejectUnauthorized: false }
        : undefined,
  });
}

export function getDatabasePool() {
  if (!databaseUrl) {
    return null;
  }

  globalDatabase.__studyJatraPool ??= createPool() ?? undefined;
  return globalDatabase.__studyJatraPool ?? null;
}

export function hasDatabaseEnv() {
  return Boolean(databaseUrl);
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  values: unknown[] = [],
): Promise<QueryResult<T>> {
  const pool = getDatabasePool();

  if (!pool) {
    throw new Error("DATABASE_URL is not configured.");
  }

  return pool.query<T>(text, values);
}

export async function withTransaction<T>(
  callback: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const pool = getDatabasePool();

  if (!pool) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const client = await pool.connect();

  try {
    await client.query("begin");
    const result = await callback(client);
    await client.query("commit");
    return result;
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
}
