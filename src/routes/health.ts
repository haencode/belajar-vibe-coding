import { Elysia } from "elysia";
import { checkDatabaseConnection } from "../db";

export const healthRoutes = new Elysia({ prefix: "/health" }).get(
  "/",
  async ({ set }) => {
    const dbStatus = await checkDatabaseConnection();

    if (!dbStatus.ok) {
      set.status = 503;
      return {
        status: "degraded",
        database: {
          connected: false,
          error: dbStatus.error,
        },
      };
    }

    return {
      status: "ok",
      database: {
        connected: true,
      },
    };
  },
);
