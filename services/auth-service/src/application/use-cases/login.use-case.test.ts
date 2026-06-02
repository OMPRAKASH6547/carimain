import { describe, expect, it } from "vitest";
import * as argon2 from "argon2";
import { LoginUseCase } from "./login.use-case";
import { InMemoryAuthRepository } from "../../infrastructure/persistence/in-memory-auth.repository";
import { JwtTokenService } from "../../infrastructure/security/jwt-token.service";

describe("LoginUseCase", () => {
  it("returns tokens for valid credentials", async () => {
    const repo = new InMemoryAuthRepository();
    await new Promise((r) => setTimeout(r, 50));
    const tokenService = new JwtTokenService("test-secret");
    const useCase = new LoginUseCase(repo, tokenService);

    const result = await useCase.execute({
      email: "admin@cariman.com",
      password: "Password123!"
    });

    expect(result.accessToken).toBeTruthy();
    expect(result.refreshToken).toBeTruthy();
  });

  it("rejects invalid password", async () => {
    const repo = new InMemoryAuthRepository();
    const tokenService = new JwtTokenService("test-secret");
    const useCase = new LoginUseCase(repo, tokenService);

    await expect(
      useCase.execute({ email: "admin@cariman.com", password: "wrong" })
    ).rejects.toThrow();
  });
});
