import { Router } from "express";

export function createHealthRoutes(serviceName: string): Router {
  const router = Router();

  router.get("/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      service: serviceName,
      timestamp: new Date().toISOString()
    });
  });

  router.get("/ready", (_req, res) => {
    res.status(200).json({ status: "ready", service: serviceName });
  });

  return router;
}
