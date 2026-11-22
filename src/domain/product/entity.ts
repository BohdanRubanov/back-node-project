import type { Category } from "../category/entity.js";

export interface Product {
	id: number;
	name: string;
	price: number;
	image: string;
	categoryId: number;
}

export interface ProductWithCategory extends Product {
	category: Category;
}
