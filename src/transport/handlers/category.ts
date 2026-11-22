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
				const id = Number(req.params.id);
				if (!Number.isInteger(id) || id <= 0) {
					res.status(400).json({ message: "Invalid category id" });
					return;
				}
				const category = await categoryService.getCategoryById(id);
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
				const { name } = req.body;
				if (typeof name !== "string" || name.trim().length === 0) {
					res.status(422).json({ message: "Invalid category data" });
					return;
				}
				const category = await categoryService.createCategory({ name });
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
