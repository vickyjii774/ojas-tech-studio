import "reflect-metadata";
import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import express from "express";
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
  server.use(express.json({ limit: "1mb" }));
  server.use(morgan("dev"));

  // Preserve existing API contracts while legacy Express handlers are migrated to Nest controllers.
  server.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }), authRoutes);
  server.use("/api/public", rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }), publicRoutes);
  server.use("/api/admin/upload", uploadRoutes);
  server.use("/api/admin", adminRoutes);
  server.use((error: any, _request: any, response: any, _next: any) => {
    console.error(error);
    if (error?.name === "ZodError") {
      return response.status(400).json({ message: "Invalid input", issues: error.issues });
    }
    return response.status(500).json({ message: "Internal server error" });
  });

  const port = Number(process.env.PORT || 5000);
  await app.listen(port, "0.0.0.0");
  console.log(`Ojas Tech Studio NestJS API listening on ${port}`);
}

bootstrap();
