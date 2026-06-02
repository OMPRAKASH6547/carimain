import { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/app-error";
import { CacheClient } from "../cache/redis-client";

export function createRateLimiter(cache: CacheClient, maxRequests = 100, windowSeconds = 60) {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const key = `rate:${req.ip}:${req.path}`;
    const current = await cache.get(key);
    const count = current ? Number(current) : 0;
    if (count >= maxRequests) {
      next(new AppError("Too many requests", 429, "RATE_LIMIT"));
      return;
    }
    await cache.set(key, String(count + 1), windowSeconds);
    next();
  };
}
