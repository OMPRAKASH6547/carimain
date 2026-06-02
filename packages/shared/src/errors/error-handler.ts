import { NextFunction, Request, Response } from "express";
import { AppError } from "./app-error";
import { Logger } from "../logger/logger";

export function createErrorHandler(logger: Logger) {
  return (err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
    if (err instanceof AppError) {
      logger.warn("Operational error", { code: err.code, message: err.message });
      res.status(err.statusCode).json({
        success: false,
        error: { code: err.code, message: err.message }
      });
      return;
    }

    logger.error("Unexpected error", {
      message: err instanceof Error ? err.message : "Unknown error"
    });
    res.status(500).json({
      success: false,
      error: { code: "INTERNAL_ERROR", message: "Internal server error" }
    });
  };
}
