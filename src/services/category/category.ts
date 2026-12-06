import type { CategoryRepository } from "../../domain/category/repository.js";
import { InvalidDataError, NotFoundError } from "../../shared/errors.js";
import type { CategoryService } from "./category.types.js";

export function createCategoryService(
	repository: CategoryRepository,
): CategoryService {
	return {
		getCategories() {
			return repository.getAll();
		},

		async getCategoryById(id) {
			const category = await repository.getById(id);
			if (!category) throw new NotFoundError("Category");
			return category;
		},

		async createCategory(input) {
			const name = input.name.trim();
			if (!name) throw new InvalidDataError("Category");
			return repository.create({ name });
		},
	};
}
