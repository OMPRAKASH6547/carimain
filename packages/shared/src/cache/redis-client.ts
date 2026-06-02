import Redis from "ioredis";
import { Logger } from "../logger/logger";

export type CacheClient = {
  get: (key: string) => Promise<string | null>;
  set: (key: string, value: string, ttlSeconds?: number) => Promise<void>;
  del: (key: string) => Promise<void>;
};

function createMemoryCache(logger: Logger): CacheClient {
  const store = new Map<string, { value: string; expiresAt?: number }>();

  return {
    async get(key) {
      const entry = store.get(key);
      if (!entry) return null;
      if (entry.expiresAt && entry.expiresAt < Date.now()) {
        store.delete(key);
        return null;
      }
      return entry.value;
    },
    async set(key, value, ttlSeconds) {
      const expiresAt = ttlSeconds ? Date.now() + ttlSeconds * 1000 : undefined;
      store.set(key, { value, expiresAt });
      logger.debug("Cache set", { key, ttlSeconds });
    },
    async del(key) {
      store.delete(key);
      logger.debug("Cache del", { key });
    }
  };
}

export function createCacheClient(logger: Logger, redisUrl?: string): CacheClient {
  if (redisUrl) {
    const redis = new Redis(redisUrl);
    redis.on("error", (err) => logger.error("Redis error", { message: err.message }));
    return {
      async get(key) {
        return redis.get(key);
      },
      async set(key, value, ttlSeconds) {
        if (ttlSeconds) {
          await redis.set(key, value, "EX", ttlSeconds);
        } else {
          await redis.set(key, value);
        }
      },
      async del(key) {
        await redis.del(key);
      }
    };
  }
  logger.info("Using in-memory cache");
  return createMemoryCache(logger);
}
