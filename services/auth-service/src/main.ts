import { createApp, createCacheClient, createLogger, loadEnv } from "@cariman/shared";
import { LoginUseCase } from "./application/use-cases/login.use-case";
import { RefreshTokenUseCase } from "./application/use-cases/refresh-token.use-case";
import { InMemoryAuthRepository } from "./infrastructure/persistence/in-memory-auth.repository";
import { JwtTokenService } from "./infrastructure/security/jwt-token.service";
import { OtpStore } from "./infrastructure/cache/otp.store";
import { AuthController } from "./interfaces/http/auth.controller";
import { createAuthRoutes } from "./interfaces/http/auth.routes";

const env = loadEnv("auth-service");
const logger = createLogger(env.serviceName);

const authRepository = new InMemoryAuthRepository();
const tokenService = new JwtTokenService(env.jwtSecret);
const cache = createCacheClient(logger);
const otpStore = new OtpStore(cache);

const loginUseCase = new LoginUseCase(authRepository, tokenService);
const refreshTokenUseCase = new RefreshTokenUseCase(tokenService);
const authController = new AuthController(loginUseCase, refreshTokenUseCase);

const app = createApp({
  serviceName: env.serviceName,
  logger,
  routes: createAuthRoutes(authController, tokenService)
});

app.listen(env.port, () => {
  logger.info("Service started", { port: env.port, otpStoreReady: !!otpStore });
});
