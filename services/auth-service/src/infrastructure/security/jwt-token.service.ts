import jwt from "jsonwebtoken";
import { AuthUser, UnauthorizedError } from "@cariman/shared";
import { TokenPair, TokenServicePort } from "../../domain/ports/token-service.port";

export class JwtTokenService implements TokenServicePort {
  constructor(private readonly secret: string) {}

  async issueTokens(user: AuthUser): Promise<TokenPair> {
    const accessToken = jwt.sign(
      { sub: user.userId, role: user.role, type: "access" },
      this.secret,
      { expiresIn: "15m" }
    );
    const refreshToken = jwt.sign(
      { sub: user.userId, role: user.role, type: "refresh" },
      this.secret,
      { expiresIn: "7d" }
    );
    return { accessToken, refreshToken, expiresIn: 900 };
  }

  async verifyAccessToken(token: string): Promise<AuthUser> {
    return this.verify(token, "access");
  }

  async verifyRefreshToken(token: string): Promise<AuthUser> {
    return this.verify(token, "refresh");
  }

  private verify(token: string, expectedType: "access" | "refresh"): AuthUser {
    try {
      const payload = jwt.verify(token, this.secret) as {
        sub: string;
        role: string;
        type: string;
      };
      if (payload.type !== expectedType) {
        throw new UnauthorizedError("Invalid token type");
      }
      return { userId: payload.sub, role: payload.role };
    } catch {
      throw new UnauthorizedError("Invalid or expired token");
    }
  }
}
