import type { ProductRepository } from "../../domain/product/repository.js";
import { InvalidDataError, NotFoundError } from "../../shared/errors.js";
import type { ProductService } from "./product.types.js";

export function createProductService(
	repository: ProductRepository,
): ProductService {
	return {
		async getProducts({ page = 1, take = 10, categoryId } = {}) {
			const offset = (page - 1) * take;
			const { data, total } = await repository.getAll({
				offset,
				take,
				categoryId,
			});
			return {
				data,
				pagination: {
					page,
					take,
					total,
					totalPages: Math.ceil(total / take),
				},
			};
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
