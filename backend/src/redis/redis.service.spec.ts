import {
  CACHE_KEYS,
  getInvalidationKeysForResource,
} from "./cache-keys";
import { RedisClientAdapter, RedisService } from "./redis.service";

function createInMemoryAdapter(): RedisClientAdapter & { store: Map<string, unknown> } {
  const store = new Map<string, unknown>();
  return {
    store,
    async get<T>(key: string): Promise<T | null> {
      return (store.get(key) as T) ?? null;
    },
    async set<T>(key: string, value: T): Promise<void> {
      store.set(key, value);
    },
    async del(...keys: string[]): Promise<number> {
      let deleted = 0;
      for (const k of keys) {
        if (store.delete(k)) deleted++;
      }
      return deleted;
    },
    async keys(pattern: string): Promise<string[]> {
      const regex = new RegExp(`^${pattern.replace(/\*/g, ".*")}$`);
      return Array.from(store.keys()).filter((k) => regex.test(k));
    },
    async ping(): Promise<boolean> {
      return true;
    },
  };
}

describe("RedisService", () => {
  it("namespaces keys and supports get/set/del", async () => {
    const adapter = createInMemoryAdapter();
    const service = new RedisService(adapter, "upstash");

    await service.set("public:settings", { companyName: "Ojas" }, 60);
    expect(await service.get("public:settings")).toEqual({ companyName: "Ojas" });

    const deleted = await service.del("public:settings");
    expect(deleted).toBe(1);
    expect(await service.get("public:settings")).toBeNull();
  });

  it("caches fetcher result via getOrSet and returns cached value on hit", async () => {
    const adapter = createInMemoryAdapter();
    const service = new RedisService(adapter, "upstash");
    const fetcher = jest.fn().mockResolvedValue([{ id: "1", title: "Web" }]);

    const first = await service.getOrSet(CACHE_KEYS.PUBLIC_SERVICES, 120, fetcher);
    const second = await service.getOrSet(CACHE_KEYS.PUBLIC_SERVICES, 120, fetcher);

    expect(first).toEqual([{ id: "1", title: "Web" }]);
    expect(second).toEqual([{ id: "1", title: "Web" }]);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("deletes keys matching a pattern", async () => {
    const adapter = createInMemoryAdapter();
    const service = new RedisService(adapter, "ioredis");

    await service.set("public:insight:a", { slug: "a" });
    await service.set("public:insight:b", { slug: "b" });
    await service.set("public:settings", { k: "v" });

    const deleted = await service.delByPattern("public:insight:*");
    expect(deleted).toBe(2);
    expect(await service.get("public:insight:a")).toBeNull();
    expect(await service.get("public:settings")).toEqual({ k: "v" });
  });

  it("reports ping status and handles adapter failures gracefully", async () => {
    const failingAdapter: RedisClientAdapter = {
      get: jest.fn().mockRejectedValue(new Error("down")),
      set: jest.fn().mockRejectedValue(new Error("down")),
      del: jest.fn().mockRejectedValue(new Error("down")),
      keys: jest.fn().mockRejectedValue(new Error("down")),
      ping: jest.fn().mockRejectedValue(new Error("down")),
    };
    const service = new RedisService(failingAdapter, "upstash");

    expect(await service.get("k")).toBeNull();
    await expect(service.set("k", "v")).resolves.toBeUndefined();
    expect(await service.del("k")).toBe(0);
    expect(await service.ping()).toEqual({ connected: false, mode: "upstash" });
  });

  it("builds correct invalidation keys for each resource", () => {
    expect(getInvalidationKeysForResource("services")).toEqual(
      expect.arrayContaining([
        CACHE_KEYS.ADMIN_DASHBOARD,
        CACHE_KEYS.adminList("services"),
        CACHE_KEYS.PUBLIC_SERVICES,
        CACHE_KEYS.PUBLIC_HOME,
      ]),
    );
    expect(getInvalidationKeysForResource("projects")).toEqual(
      expect.arrayContaining([
        CACHE_KEYS.PUBLIC_PROJECTS,
        CACHE_KEYS.PUBLIC_HOME,
      ]),
    );
    expect(getInvalidationKeysForResource("insights", "my-post")).toEqual(
      expect.arrayContaining([
        CACHE_KEYS.PUBLIC_INSIGHTS,
        CACHE_KEYS.publicInsight("my-post"),
      ]),
    );
    expect(getInvalidationKeysForResource("settings")).toEqual(
      expect.arrayContaining([CACHE_KEYS.PUBLIC_SETTINGS]),
    );
  });
});
