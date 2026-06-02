import { Router } from "express";

export function createServiceRoutes(serviceName: string): Router {
  const router = Router();
  router.get("/api/v1/info", (_req, res) => {
    res.json({ service: serviceName, version: "0.1.0", layer: "interfaces" });
  });
  return router;
}
