import { Router } from "express";
import { createCategorySchema } from "../dto/category/requests.js";
import { idParamsSchema } from "../dto/common.js";
import type { CategoryHandlers } from "../handlers/category.js";
import { validate } from "../middlewares/validate.js";

export function createCategoryRouter(handlers: CategoryHandlers) {
	const router = Router();
	router.get("/", handlers.getCategories);
	router.get(
		"/:id",
		validate({ params: idParamsSchema }),
		handlers.getCategoryById,
	);
	router.post(
		"/",
		validate({ body: createCategorySchema }),
		handlers.createCategory,
	);
	return router;
}
