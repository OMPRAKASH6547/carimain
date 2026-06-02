import { UnauthorizedError } from "@cariman/shared";
import * as argon2 from "argon2";
import { AuthRepositoryPort } from "../../domain/ports/auth-repository.port";
import { TokenServicePort } from "../../domain/ports/token-service.port";

export type LoginInput = { email: string; password: string };

export class LoginUseCase {
  constructor(
    private readonly authRepository: AuthRepositoryPort,
    private readonly tokenService: TokenServicePort
  ) {}

  async execute(input: LoginInput) {
    const user = await this.authRepository.findByEmail(input.email.toLowerCase());
    if (!user) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const valid = await argon2.verify(user.passwordHash, input.password);
    if (!valid) {
      throw new UnauthorizedError("Invalid email or password");
    }

    return this.tokenService.issueTokens({ userId: user.userId, role: user.role });
  }
}
