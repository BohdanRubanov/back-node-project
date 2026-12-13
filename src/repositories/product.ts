import { isStructuredError } from "@prisma/orm-postgres/utils/structured-error";
import type { ProductRepository } from "../domain/product/repository.js";
import type { Database } from "../prisma/db.js";
import { ConflictError, NotFoundError } from "../shared/errors.js";

export function createProductRepository(database: Database): ProductRepository {
	return {
		async getAll({ offset = 0, take = 10, categoryId } = {}) {
			const products = database.orm.public.Product;
			const filtered =
				categoryId === undefined ? products : products.where({ categoryId });
			const data = await filtered
				.include("category")
				.orderBy((p) => p.id.asc())
				.offset(offset)
				.limit(take)
				.all();
			const { total } = await filtered.aggregate((a) => ({
				total: a.count(),
			}));
			return { data, total };
		},

		async getById(id) {
			return database.orm.public.Product.where({ id })
				.include("category")
				.first();
		},

		async create(data) {
			const { categoryId, ...fields } = data;
			try {
				return await database.orm.public.Product.create({
					...fields,
					category: (category) => category.connect({ id: categoryId }),
				});
			} catch (error) {
				if (
					error instanceof Error &&
					"sqlState" in error &&
					error.sqlState === "23505"
				) {
					throw new ConflictError("Product");
				}
				if (
					isStructuredError(error) &&
					error.code === "ORM.RELATION_ROW_MISSING"
				) {
					throw new NotFoundError("Category");
				}
				throw error;
			}
		},
	};
}
