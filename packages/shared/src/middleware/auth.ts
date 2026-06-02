import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../errors/app-error";

export type AuthUser = {
  userId: string;
  role: string;
};

declare global {
  namespace Express {
    interface Request {
      authUser?: AuthUser;
    }
  }
}

export type TokenVerifier = (token: string) => Promise<AuthUser>;

export function createAuthMiddleware(verifyToken: TokenVerifier) {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      const header = req.headers.authorization;
      if (!header?.startsWith("Bearer ")) {
        throw new UnauthorizedError("Missing bearer token");
      }
      const token = header.slice("Bearer ".length);
      req.authUser = await verifyToken(token);
      next();
    } catch (error) {
      next(error instanceof UnauthorizedError ? error : new UnauthorizedError("Invalid token"));
    }
  };
}
