import { z } from "zod";

export const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(5000),
  FRONTEND_URL: z.string().default("http://localhost:3000"),

  // Database (Supabase Postgres in production, Docker Postgres locally)
  DATABASE_URL: z
    .string()
    .default("postgresql://ojas:ojas_password@localhost:5432/ojas_tech_studio"),
  DB_SSL: z.enum(["true", "false", "auto"]).default("auto"),
  DB_LOGGING: z.enum(["true", "false"]).default("false"),
  DB_POOL_MAX: z.coerce.number().int().positive().default(10),

  // Redis (Upstash REST in production, TCP Redis in Docker locally)
  UPSTASH_REDIS_REST_URL: z.string().optional().default(""),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional().default(""),
  REDIS_URL: z.string().optional().default(""),
  REDIS_TTL_SECONDS: z.coerce.number().int().positive().default(300),
  REDIS_KEY_PREFIX: z.string().default("ojas"),

  // Auth
  JWT_SECRET: z.string().default("dev-only-change-me-in-production"),
  JWT_EXPIRES_IN: z.string().default("1d"),

  // Seed admin
  ADMIN_NAME: z.string().default("Ojas Admin"),
  ADMIN_EMAIL: z.string().email().default("admin@ojastechstudio.com"),
  ADMIN_PASSWORD: z.string().optional().default(""),

  // Email (Resend)
  RESEND_API_KEY: z.string().optional().default(""),
  CONTACT_TO_EMAIL: z.string().optional().default(""),
  CONTACT_FROM_EMAIL: z.string().optional().default(""),

  // Media (Cloudinary)
  CLOUDINARY_CLOUD_NAME: z.string().optional().default(""),
  CLOUDINARY_API_KEY: z.string().optional().default(""),
  CLOUDINARY_API_SECRET: z.string().optional().default(""),
});

export type AppEnv = z.infer<typeof envSchema>;

export function parseEnv(raw: NodeJS.ProcessEnv = process.env): AppEnv {
  return envSchema.parse(raw);
}

export function shouldUseDatabaseSsl(databaseUrl: string, mode: AppEnv["DB_SSL"]): boolean {
  if (mode === "true") return true;
  if (mode === "false") return false;
  const lower = databaseUrl.toLowerCase();
  return (
    lower.includes("supabase.co") ||
    lower.includes("supabase.com") ||
    lower.includes("sslmode=require")
  );
}

export function getAllowedOrigins(frontendUrl: string): string[] {
  return frontendUrl
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}
