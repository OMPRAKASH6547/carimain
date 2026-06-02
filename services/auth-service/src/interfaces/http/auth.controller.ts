import { Request, Response, NextFunction } from "express";
import { validate } from "@cariman/shared";
import { z } from "zod";
import { LoginUseCase } from "../../application/use-cases/login.use-case";
import { RefreshTokenUseCase } from "../../application/use-cases/refresh-token.use-case";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

const refreshSchema = z.object({
  refreshToken: z.string().min(10)
});

export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase
  ) {}

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const body = validate(loginSchema, req.body);
      const tokens = await this.loginUseCase.execute(body);
      res.status(200).json({ success: true, data: tokens });
    } catch (error) {
      next(error);
    }
  };

  refresh = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const body = validate(refreshSchema, req.body);
      const tokens = await this.refreshTokenUseCase.execute(body);
      res.status(200).json({ success: true, data: tokens });
    } catch (error) {
      next(error);
    }
  };

  me = async (req: Request, res: Response): Promise<void> => {
    res.status(200).json({ success: true, data: { user: req.authUser } });
  };
}
