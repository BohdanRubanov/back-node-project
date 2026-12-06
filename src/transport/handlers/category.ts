import type { RequestHandler } from "express";
import type { CategoryService } from "../../services/category/category.types.js";
import type { CreateCategoryRequest } from "../dto/category/requests.js";
import type { CategoryResponse } from "../dto/category/responses.js";
import type { ErrorResponse, IdParams, NoParams } from "../dto/common.js";

export interface CategoryHandlers {
	getCategories: RequestHandler<NoParams, CategoryResponse[] | ErrorResponse>;
	getCategoryById: RequestHandler<IdParams, CategoryResponse | ErrorResponse>;
	createCategory: RequestHandler<
		NoParams,
		CategoryResponse | ErrorResponse,
		CreateCategoryRequest
	>;
}

export function createCategoryHandlers(
	categoryService: CategoryService,
): CategoryHandlers {
	return {
		async getCategories(_req, res) {
			try {
				const categories = await categoryService.getCategories();
				res.status(200).json(categories);
			} catch (error) {
				console.error(error);
				res.status(500).json({ message: "Internal server error" });
			}
		},

		async getCategoryById(req, res) {
			try {
				const category = await categoryService.getCategoryById(req.params.id);
				if (!category) {
					res.status(404).json({ message: "Category not found" });
					return;
				}
				res.status(200).json(category);
			} catch (error) {
				console.error(error);
				res.status(500).json({ message: "Internal server error" });
			}
		},
		async createCategory(req, res) {
			try {
				const category = await categoryService.createCategory(req.body);
				res.status(201).json(category);
			} catch (error) {
				if (
					error instanceof Error &&
					error.message === "CATEGORY_ALREADY_EXISTS"
				) {
					res.status(409).json({
						message: "Category already exists",
					});
					return;
				}
				console.error(error);
				res.status(500).json({ message: "Internal server error" });
			}
		},
	};
}
