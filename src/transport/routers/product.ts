import { Router } from "express";
import { idParamsSchema } from "../dto/common.js";
import {
	createProductSchema,
	productsQuerySchema,
} from "../dto/product/requests.js";
import type { ProductHandlers } from "../handlers/product.js";
import { validate } from "../middlewares/validate.js";

export function createProductRouter(handlers: ProductHandlers) {
	const router = Router();
	router.get(
		"/",
		validate({ query: productsQuerySchema }),
		handlers.getProducts,
	);
	router.get(
		"/:id",
		validate({ params: idParamsSchema }),
		handlers.getProductById,
	);
	router.post(
		"/",
		validate({ body: createProductSchema }),
		handlers.createProduct,
	);
	return router;
}
