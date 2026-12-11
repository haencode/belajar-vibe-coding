import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;

export const pool = mysql.createPool({
  uri: databaseUrl,
});

export const db = drizzle({
  client: pool,
  schema,
  mode: "default",
});

/**
 * Verifies connectivity to the configured MySQL database.
 */
export async function checkDatabaseConnection(): Promise<{
  ok: boolean;
  error?: string;
}> {
  if (!databaseUrl) {
    return { ok: false, error: "DATABASE_URL is not configured" };
  }

  try {
    await db.execute(sql`SELECT 1`);
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Unknown database error",
    };
  }
}
