import type { ProductRepository } from "../../domain/product/repository.js";
import type { ProductService } from "./product.types.js";

export function createProductService(
	repository: ProductRepository,
): ProductService {
	return {
		getProducts(filter) {
			return repository.getAll(filter);
		},

		getProductById(id) {
			return repository.getById(id);
		},

		async createProduct(input) {
			const name = input.name.trim();
			if (
				!name ||
				!Number.isInteger(input.price) ||
				input.price <= 0 ||
				!Number.isInteger(input.categoryId) ||
				input.categoryId <= 0
			) {
				throw new Error("INVALID_PRODUCT_DATA");
			}
			return repository.create({
				name,
				price: input.price,
				image: input.image ?? "",
				categoryId: input.categoryId,
			});
		},
	};
}
