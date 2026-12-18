import { Controller, Get } from "@nestjs/common";
import { DataSource } from "typeorm";
import { RedisService } from "../redis/redis.service";

@Controller("api")
export class HealthController {
  constructor(
    private readonly dataSource: DataSource,
    private readonly redis: RedisService,
  ) {}

  @Get("health")
  async health() {
    let database = false;
    try {
      await this.dataSource.query("SELECT 1");
      database = true;
    } catch {
      database = false;
    }

    const redisStatus = await this.redis.ping();

    return {
      ok: database,
      service: "ojas-tech-studio-api",
      storage: "supabase-postgres-typeorm",
      runtime: "nestjs-typescript",
      database: { connected: database },
      redis: redisStatus,
      timestamp: new Date().toISOString(),
    };
  }

  @Get("health/ping")
  async ping() {
    await this.dataSource.query("SELECT 1");
    return { ok: true, pong: true, timestamp: new Date().toISOString() };
  }
}
