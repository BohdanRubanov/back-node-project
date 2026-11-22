import type { Product, ProductWithCategory } from "./entity.js";

export type NewProduct = Omit<Product, "id">;

export interface ProductFilter {
	take?: number;
	categoryId?: number;
}

export interface ProductRepository {
	getAll(filter?: ProductFilter): Promise<ProductWithCategory[]>;
	getById(id: number): Promise<ProductWithCategory | null>;
	create(data: NewProduct): Promise<Product>;
}
