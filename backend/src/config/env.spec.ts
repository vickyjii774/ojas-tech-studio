import { getAllowedOrigins, parseEnv, shouldUseDatabaseSsl } from "./env";

describe("env config", () => {
  it("applies safe defaults when optional env vars are missing", () => {
    const env = parseEnv({});
    expect(env.PORT).toBe(5000);
    expect(env.NODE_ENV).toBe("development");
    expect(env.DB_SSL).toBe("auto");
    expect(env.REDIS_KEY_PREFIX).toBe("ojas");
    expect(env.REDIS_TTL_SECONDS).toBe(300);
  });

  it("coerces numeric PORT and REDIS_TTL_SECONDS", () => {
    const env = parseEnv({ PORT: "8080", REDIS_TTL_SECONDS: "600", DB_POOL_MAX: "20" });
    expect(env.PORT).toBe(8080);
    expect(env.REDIS_TTL_SECONDS).toBe(600);
    expect(env.DB_POOL_MAX).toBe(20);
  });

  it("detects SSL automatically for Supabase and sslmode=require", () => {
    expect(shouldUseDatabaseSsl("postgresql://postgres:pw@db.abc.supabase.co:5432/postgres", "auto")).toBe(true);
    expect(shouldUseDatabaseSsl("postgresql://postgres:pw@aws-0.pooler.supabase.com:6543/postgres", "auto")).toBe(true);
    expect(shouldUseDatabaseSsl("postgresql://u:p@host:5432/db?sslmode=require", "auto")).toBe(true);
    expect(shouldUseDatabaseSsl("postgresql://ojas:ojas_password@localhost:5432/ojas", "auto")).toBe(false);
  });

  it("honors explicit DB_SSL true/false overrides", () => {
    expect(shouldUseDatabaseSsl("postgresql://localhost/db", "true")).toBe(true);
    expect(shouldUseDatabaseSsl("postgresql://db.abc.supabase.co/db", "false")).toBe(false);
  });

  it("parses comma-separated FRONTEND_URL origins", () => {
    expect(getAllowedOrigins("https://a.com, https://b.com , ")).toEqual([
      "https://a.com",
      "https://b.com",
    ]);
  });
});
