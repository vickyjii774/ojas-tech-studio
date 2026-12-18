import { HealthController } from "./health.controller";

describe("HealthController", () => {
  it("reports healthy when database and redis respond", async () => {
    const ds = { query: jest.fn().mockResolvedValue([{ "?column?": 1 }]) };
    const redis = { ping: jest.fn().mockResolvedValue({ connected: true, mode: "upstash" }) };
    const ctrl = new HealthController(ds as any, redis as any);

    const res = await ctrl.health();
    expect(res.ok).toBe(true);
    expect(res.storage).toBe("supabase-postgres-typeorm");
    expect(res.database.connected).toBe(true);
    expect(res.redis).toEqual({ connected: true, mode: "upstash" });
  });

  it("reports ok=false when database query fails", async () => {
    const ds = { query: jest.fn().mockRejectedValue(new Error("db down")) };
    const redis = { ping: jest.fn().mockResolvedValue({ connected: false, mode: "disabled" }) };
    const ctrl = new HealthController(ds as any, redis as any);

    const res = await ctrl.health();
    expect(res.ok).toBe(false);
    expect(res.database.connected).toBe(false);
  });

  it("responds to /health/ping with pong", async () => {
    const ds = { query: jest.fn().mockResolvedValue([{ "?column?": 1 }]) };
    const redis = { ping: jest.fn() };
    const ctrl = new HealthController(ds as any, redis as any);

    const res = await ctrl.ping();
    expect(res.ok).toBe(true);
    expect(res.pong).toBe(true);
  });
});
