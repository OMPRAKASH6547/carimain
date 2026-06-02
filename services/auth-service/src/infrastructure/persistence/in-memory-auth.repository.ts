import * as argon2 from "argon2";
import { AuthRepositoryPort } from "../../domain/ports/auth-repository.port";
import { UserCredentials } from "../../domain/entities/user-credentials";

export class InMemoryAuthRepository implements AuthRepositoryPort {
  private readonly users = new Map<string, UserCredentials>();
  private readonly ready: Promise<void>;

  constructor() {
    this.ready = this.seed();
  }

  private async seed(): Promise<void> {
    const passwordHash = await argon2.hash("Password123!");
    this.users.set("admin@cariman.com", {
      userId: "usr_admin_1",
      email: "admin@cariman.com",
      passwordHash,
      role: "admin"
    });
  }

  async findByEmail(email: string): Promise<UserCredentials | null> {
    await this.ready;
    return this.users.get(email) ?? null;
  }

  async save(user: UserCredentials): Promise<void> {
    await this.ready;
    this.users.set(user.email, user);
  }
}
