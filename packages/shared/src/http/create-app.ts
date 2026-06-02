import express, { Router } from "express";
import { Logger } from "../logger/logger";
import { createErrorHandler } from "../errors/error-handler";
import { requestIdMiddleware } from "../middleware/request-id";
import { createHealthRoutes } from "./health-routes";

export type CreateAppOptions = {
  serviceName: string;
  logger: Logger;
  routes?: Router;
};

export function createApp({ serviceName, logger, routes }: CreateAppOptions) {
  const app = express();

  app.use(express.json({ limit: "1mb" }));
  app.use(requestIdMiddleware);
  app.use(createHealthRoutes(serviceName));

  if (routes) {
    app.use(routes);
  }

  app.use(createErrorHandler(logger));

  return app;
}
