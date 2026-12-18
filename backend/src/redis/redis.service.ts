import { Injectable, Logger, OnModuleDestroy } from "@nestjs/common";
import { Redis as UpstashRedis } from "@upstash/redis";
import IORedis from "ioredis";
import { parseEnv } from "../config/env";

export type RedisMode = "upstash" | "ioredis" | "disabled";

export interface RedisClientAdapter {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, ttlSeconds: number): Promise<void>;
  del(...keys: string[]): Promise<number>;
  keys(pattern: string): Promise<string[]>;
  ping(): Promise<boolean>;
  close?(): Promise<void>;
}

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private readonly prefix: string;
  private readonly defaultTtl: number;
  private readonly mode: RedisMode;
  private readonly adapter: RedisClientAdapter | null;

  constructor(customAdapter?: RedisClientAdapter, customMode?: RedisMode) {
    const env = parseEnv();
    this.prefix = env.REDIS_KEY_PREFIX || "ojas";
    this.defaultTtl = env.REDIS_TTL_SECONDS || 300;

    if (customAdapter) {
      this.adapter = customAdapter;
      this.mode = customMode ?? "upstash";
      return;
    }

    if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
      const client = new UpstashRedis({
        url: env.UPSTASH_REDIS_REST_URL,
        token: env.UPSTASH_REDIS_REST_TOKEN,
      });
      this.mode = "upstash";
      this.adapter = {
        async get<T>(key: string): Promise<T | null> {
          const val = await client.get<T>(key);
          return val ?? null;
        },
        async set<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
          await client.set(key, value, { ex: ttlSeconds });
        },
        async del(...keys: string[]): Promise<number> {
          if (!keys.length) return 0;
          return client.del(...keys);
        },
        async keys(pattern: string): Promise<string[]> {
          return client.keys(pattern);
        },
        async ping(): Promise<boolean> {
          const res = await client.ping();
          return res === "PONG";
        },
      };
      this.logger.log("Redis configured in Upstash REST mode");
    } else if (env.REDIS_URL) {
      const client = new IORedis(env.REDIS_URL, {
        maxRetriesPerRequest: 2,
        enableReadyCheck: true,
        lazyConnect: false,
      });
      client.on("error", (err) => {
        this.logger.warn(`Redis TCP error: ${err.message}`);
      });
      this.mode = "ioredis";
      this.adapter = {
        async get<T>(key: string): Promise<T | null> {
          const raw = await client.get(key);
          if (raw === null) return null;
          try {
            return JSON.parse(raw) as T;
          } catch {
            return raw as unknown as T;
          }
        },
        async set<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
          await client.set(key, JSON.stringify(value), "EX", ttlSeconds);
        },
        async del(...keys: string[]): Promise<number> {
          if (!keys.length) return 0;
          return client.del(...keys);
        },
        async keys(pattern: string): Promise<string[]> {
          return client.keys(pattern);
        },
        async ping(): Promise<boolean> {
          const res = await client.ping();
          return res === "PONG";
        },
        async close(): Promise<void> {
          await client.quit();
        },
      };
      this.logger.log("Redis configured in local TCP (ioredis) mode");
    } else {
      this.mode = "disabled";
      this.adapter = null;
      this.logger.warn("Redis is not configured; falling back to direct database queries.");
    }
  }

  getMode(): RedisMode {
    return this.mode;
  }

  key(rawKey: string): string {
    return `${this.prefix}:${rawKey}`;
  }

  async get<T>(rawKey: string): Promise<T | null> {
    if (!this.adapter) return null;
    try {
      return await this.adapter.get<T>(this.key(rawKey));
    } catch (err) {
      this.logger.warn(`Redis GET failed for ${rawKey}: ${(err as Error).message}`);
      return null;
    }
  }

  async set<T>(rawKey: string, value: T, ttlSeconds = this.defaultTtl): Promise<void> {
    if (!this.adapter) return;
    try {
      await this.adapter.set<T>(this.key(rawKey), value, ttlSeconds);
    } catch (err) {
      this.logger.warn(`Redis SET failed for ${rawKey}: ${(err as Error).message}`);
    }
  }

  async del(...rawKeys: string[]): Promise<number> {
    if (!this.adapter || !rawKeys.length) return 0;
    try {
      const namespaced = rawKeys.map((k) => this.key(k));
      return await this.adapter.del(...namespaced);
    } catch (err) {
      this.logger.warn(`Redis DEL failed: ${(err as Error).message}`);
      return 0;
    }
  }

  async delByPattern(rawPattern: string): Promise<number> {
    if (!this.adapter) return 0;
    try {
      const matches = await this.adapter.keys(this.key(rawPattern));
      if (!matches.length) return 0;
      return await this.adapter.del(...matches);
    } catch (err) {
      this.logger.warn(`Redis delByPattern failed for ${rawPattern}: ${(err as Error).message}`);
      return 0;
    }
  }

  /**
   * Cache-aside helper: returns cached data from Redis when present; otherwise
   * fetches from the database, writes back to Redis with TTL, and returns it.
   */
  async getOrSet<T>(
    rawKey: string,
    ttlSeconds: number,
    fetcher: () => Promise<T>,
  ): Promise<T> {
    const cached = await this.get<T>(rawKey);
    if (cached !== null) return cached;

    const fresh = await fetcher();
    await this.set(rawKey, fresh, ttlSeconds);
    return fresh;
  }

  async ping(): Promise<{ connected: boolean; mode: RedisMode }> {
    if (!this.adapter) return { connected: false, mode: this.mode };
    try {
      const ok = await this.adapter.ping();
      return { connected: ok, mode: this.mode };
    } catch {
      return { connected: false, mode: this.mode };
    }
  }

  async onModuleDestroy(): Promise<void> {
    if (this.adapter?.close) {
      await this.adapter.close();
    }
  }
}
