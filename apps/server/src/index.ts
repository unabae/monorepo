import { Hono } from "hono";
import { PORT } from "./config/env";

// Middlewares
import { corsMiddleware } from "./middleware/corsMiddleware";
import { loggerMiddleware } from "./middleware/loggerMiddleware";
import { authRoutes } from "./routes/auth";
import { authMiddleware } from "./middleware/authMiddleware";

const app = new Hono();

// Middlwares
app.use("*", corsMiddleware); // Apply CORS middleware
app.use("*", loggerMiddleware); // Set up logger middleware

// Routes
app.route("/", authRoutes); // Auth routes

// Basic route for testing
app.get("/", (c) => c.text("Hello Hono!"));

console.log(`Server running on http://localhost:${PORT}`);

export default {
  port: Number(PORT),
  fetch: app.fetch,
};
