export type UserCredentials = {
  userId: string;
  email: string;
  passwordHash: string;
  role: "customer" | "carpenter" | "admin";
};
