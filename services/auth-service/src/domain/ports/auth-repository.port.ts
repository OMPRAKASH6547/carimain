import { UserCredentials } from "../entities/user-credentials";

export interface AuthRepositoryPort {
  findByEmail(email: string): Promise<UserCredentials | null>;
  save(user: UserCredentials): Promise<void>;
}
