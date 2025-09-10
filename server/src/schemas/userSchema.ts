import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(2, "Name must be 2 or more characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be 6 or more characters"),
});

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});