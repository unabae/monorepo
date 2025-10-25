import { createMiddleware } from "hono/factory";
import { auth } from "../lib/auth";
import { Context, Next } from "hono";
import { SessionType } from "../types/types";

export const authMiddleware = createMiddleware<SessionType>(
  async (c: Context, next: Next) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers });

    if (!session) {
      // c.set("user", null);
      // c.set("session", null);
      // return next();
      return c.json({ error: "Unauthorized" }, 401);
    }

    c.set("user", session.user);
    c.set("session", session.session);
    return next();
  }
);
