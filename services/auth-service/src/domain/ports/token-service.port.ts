import { AuthUser } from "@cariman/shared";

export type TokenPair = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
};

export interface TokenServicePort {
  issueTokens(user: AuthUser): Promise<TokenPair>;
  verifyAccessToken(token: string): Promise<AuthUser>;
  verifyRefreshToken(token: string): Promise<AuthUser>;
}
