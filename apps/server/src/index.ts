import { Hono } from "hono";
import { PORT } from "./config/env";

const app = new Hono();

app.get("/", (c) => c.text("Hello Hono!"));

console.log(`Server running on http://localhost:${PORT}`);

export default {
  port: Number(PORT),
  fetch: app.fetch,
};
