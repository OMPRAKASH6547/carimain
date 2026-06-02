import { Router } from "express";
import { createAuthMiddleware } from "@cariman/shared";
import { AuthController } from "./auth.controller";
import { TokenServicePort } from "../../domain/ports/token-service.port";

export function createAuthRoutes(controller: AuthController, tokenService: TokenServicePort): Router {
  const router = Router();

  router.post("/auth/login", controller.login);
  router.post("/auth/refresh", controller.refresh);
  router.get("/auth/me", createAuthMiddleware((t) => tokenService.verifyAccessToken(t)), controller.me);

  return router;
}
