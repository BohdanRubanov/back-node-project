import { z } from "zod";

export const createProductSchema = z.object({
	name: z.string().trim().min(1).max(100),
	price: z.number().int().positive(),
	image: z.string().max(2048).optional(),
	categoryId: z.number().int().positive(),
});
export type CreateProductRequest = z.infer<typeof createProductSchema>;

export const productsQuerySchema = z.object({
	page: z.coerce.number().int().positive().max(10000).optional(),
	take: z.coerce.number().int().positive().max(100).optional(),
	categoryId: z.coerce.number().int().positive().optional(),
});
export type ProductsQuery = z.infer<typeof productsQuerySchema>;
