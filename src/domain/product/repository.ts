import type { Product, ProductWithCategory } from "./entity.js";

export type NewProduct = Omit<Product, "id">;

export interface ProductFilter {
	offset?: number;
	take?: number;
	categoryId?: number;
}

export interface ProductListResult {
	data: ProductWithCategory[];
	total: number;
}

export interface ProductRepository {
	getAll(filter?: ProductFilter): Promise<ProductListResult>;
	getById(id: number): Promise<ProductWithCategory | null>;
	create(data: NewProduct): Promise<Product>;
}
