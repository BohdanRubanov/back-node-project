import { z } from "zod";

export const createProductSchema = z.object({
	name: z.string().trim().min(1).max(100),
	price: z.number().int().positive(),
	image: z.string().max(2048).optional(),
	categoryId: z.number().int().positive(),
});
export type CreateProductRequest = z.infer<typeof createProductSchema>;

export const productsQuerySchema = z.object({
	take: z.coerce.number().int().positive().optional(),
	categoryId: z.coerce.number().int().positive().optional(),
});
export type ProductsQuery = z.infer<typeof productsQuerySchema>;
