import type { CategoryResponse } from "../category/responses.js";

export interface ProductResponse {
	id: number;
	name: string;
	price: number;
	image: string;
	categoryId: number;
}

export interface ProductWithCategoryResponse extends ProductResponse {
	category: CategoryResponse;
}
