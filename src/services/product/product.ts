import type { ProductRepository } from "../../domain/product/repository.js";
import { InvalidDataError, NotFoundError } from "../../shared/errors.js";
import type { ProductService } from "./product.types.js";

export function createProductService(
	repository: ProductRepository,
): ProductService {
	return {
		getProducts(filter) {
			return repository.getAll(filter);
		},

		async getProductById(id) {
			const product = await repository.getById(id);
			if (!product) throw new NotFoundError("Product");
			return product;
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
				throw new InvalidDataError("Product");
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
