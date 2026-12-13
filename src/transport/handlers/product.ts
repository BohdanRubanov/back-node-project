import type { RequestHandler } from "express";
import type { ProductService } from "../../services/product/product.types.js";
import type { IdParams, NoParams } from "../dto/common.js";
import type {
	CreateProductRequest,
	ProductsQuery,
} from "../dto/product/requests.js";
import type {
	ProductResponse,
	ProductsPageResponse,
	ProductWithCategoryResponse,
} from "../dto/product/responses.js";

export interface ProductHandlers {
	getProducts: RequestHandler<
		NoParams,
		ProductsPageResponse,
		unknown,
		ProductsQuery
	>;
	getProductById: RequestHandler<IdParams, ProductWithCategoryResponse>;
	createProduct: RequestHandler<
		NoParams,
		ProductResponse,
		CreateProductRequest
	>;
}

export function createProductHandlers(
	productService: ProductService,
): ProductHandlers {
	return {
		async getProducts(req, res) {
			const result = await productService.getProducts(req.query);
			res.status(200).json(result);
		},
		async getProductById(req, res) {
			const product = await productService.getProductById(req.params.id);
			res.status(200).json(product);
		},
		async createProduct(req, res) {
			const product = await productService.createProduct(req.body);
			res.status(201).json(product);
		},
	};
}
