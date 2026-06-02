import { ZodSchema } from "zod";
import { ValidationError } from "../errors/app-error";

export function validate<T>(schema: ZodSchema<T>, input: unknown): T {
  const result = schema.safeParse(input);
  if (!result.success) {
    const message = result.error.issues.map((i) => i.message).join(", ");
    throw new ValidationError(message);
  }
  return result.data;
}
