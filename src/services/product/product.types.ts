import type {
	Product,
	ProductWithCategory,
} from "../../domain/product/entity.js";
import type { ProductFilter } from "../../domain/product/repository.js";

export interface CreateProductInput {
	name: string;
	price: number;
	image?: string;
	categoryId: number;
}

export interface ProductService {
	getProducts(filter?: ProductFilter): Promise<ProductWithCategory[]>;
	getProductById(id: number): Promise<ProductWithCategory | null>;
	createProduct(input: CreateProductInput): Promise<Product>;
}
