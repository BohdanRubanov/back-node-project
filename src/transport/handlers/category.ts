import type { RequestHandler } from "express";
import type { CategoryService } from "../../services/category/category.types.js";
import type { CreateCategoryRequest } from "../dto/category/requests.js";
import type { CategoryResponse } from "../dto/category/responses.js";
import type { IdParams, NoParams } from "../dto/common.js";

export interface CategoryHandlers {
	getCategories: RequestHandler<NoParams, CategoryResponse[]>;
	getCategoryById: RequestHandler<IdParams, CategoryResponse>;
	createCategory: RequestHandler<
		NoParams,
		CategoryResponse,
		CreateCategoryRequest
	>;
}

export function createCategoryHandlers(
	categoryService: CategoryService,
): CategoryHandlers {
	return {
		async getCategories(_req, res) {
			const categories = await categoryService.getCategories();
			res.status(200).json(categories);
		},
		async getCategoryById(req, res) {
			const category = await categoryService.getCategoryById(req.params.id);
			res.status(200).json(category);
		},
		async createCategory(req, res) {
			const category = await categoryService.createCategory(req.body);
			res.status(201).json(category);
		},
	};
}
