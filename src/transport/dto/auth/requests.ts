import { z } from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email().max(254));

export const registerSchema = z.object({
	email,
	password: z.string().min(8).max(128),
});
export type RegisterRequest = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
	email,
	password: z.string().min(1).max(128),
});
export type LoginRequest = z.infer<typeof loginSchema>;
