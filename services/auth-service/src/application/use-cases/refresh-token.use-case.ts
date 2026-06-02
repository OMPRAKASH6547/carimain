import { TokenServicePort } from "../../domain/ports/token-service.port";

export type RefreshInput = { refreshToken: string };

export class RefreshTokenUseCase {
  constructor(private readonly tokenService: TokenServicePort) {}

  async execute(input: RefreshInput) {
    const user = await this.tokenService.verifyRefreshToken(input.refreshToken);
    return this.tokenService.issueTokens(user);
  }
}
