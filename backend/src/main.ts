import "reflect-metadata";
import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { json } from "express";
import helmet from "helmet";
import { AppModule } from "./app.module";
import { getAllowedOrigins, parseEnv } from "./config/env";

async function bootstrap() {
  const env = parseEnv();
  const app = await NestFactory.create(AppModule);

  app.use(helmet());
  app.use(json({ limit: "1mb" }));

  const allowed = getAllowedOrigins(env.FRONTEND_URL);
  app.enableCors({
    origin: (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void,
    ) => {
      if (!origin || allowed.includes(origin)) return callback(null, true);
      if (env.NODE_ENV !== "production") {
        try {
          const url = new URL(origin);
          const octets = url.hostname.split(".").map(Number);
          const privateIp =
            octets.length === 4 &&
            octets.every((n) => Number.isInteger(n) && n >= 0 && n <= 255) &&
            (octets[0] === 10 ||
              (octets[0] === 192 && octets[1] === 168) ||
              (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) ||
              octets[0] === 127);
          if (
            url.protocol === "http:" &&
            url.port === "3000" &&
            (url.hostname === "localhost" || privateIp)
          ) {
            return callback(null, true);
          }
        } catch {
          // fall through to rejection
        }
      }
      return callback(new Error("Origin is not allowed by CORS"));
    },
    credentials: true,
  });

  await app.listen(env.PORT, "0.0.0.0");
  console.log(`Ojas Tech Studio NestJS API listening on port ${env.PORT}`);
}

bootstrap().catch((err) => {
  console.error("Failed to start API server:", err);
  process.exit(1);
});
