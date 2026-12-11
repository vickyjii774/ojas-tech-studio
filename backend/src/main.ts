import "reflect-metadata";
import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { rateLimit } from "express-rate-limit";
import { AppModule } from "./app.module.js";
import authRoutes from "./routes/auth.js";
import publicRoutes from "./routes/public.js";
import adminRoutes from "./routes/admin.js";
import uploadRoutes from "./routes/upload.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const server = app.getHttpAdapter().getInstance();

  server.use(helmet());
  server.use(cors({
    origin: (process.env.FRONTEND_URL || "http://localhost:3000").split(",").map((value) => value.trim()),
    credentials: true,
  }));
  server.use(expressJson());
  server.use(morgan("dev"));

  // Keep the existing API URLs stable while route handlers are migrated to Nest controllers.
  server.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }), authRoutes);
  server.use("/api/public", rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }), publicRoutes);
  server.use("/api/admin/upload", uploadRoutes);
  server.use("/api/admin", adminRoutes);

  const port = Number(process.env.PORT || 5000);
  await app.listen(port, "0.0.0.0");
  console.log(`Ojas Tech Studio NestJS API listening on ${port}`);
}

function expressJson() {
  // Express is Nest's default HTTP adapter; JSON parsing is configured on that adapter.
  return requireJsonMiddleware();
}

function requireJsonMiddleware() {
  // Imported lazily to keep bootstrap setup explicit.
  return jsonParser;
}

import express from "express";
const jsonParser = express.json({ limit: "1mb" });

bootstrap();
