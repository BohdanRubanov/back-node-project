import type { RequestHandler } from "express";
import type { ProductService } from "../../services/product/product.types.js";
import type { ErrorResponse, IdParams, NoParams } from "../dto/common.js";
import type {
	CreateProductRequest,
	ProductsQuery,
} from "../dto/product/requests.js";
import type {
	ProductResponse,
	ProductWithCategoryResponse,
} from "../dto/product/responses.js";

export interface ProductHandlers {
	getProducts: RequestHandler<
		NoParams,
		ProductWithCategoryResponse[] | ErrorResponse,
		unknown,
		ProductsQuery
	>;
	getProductById: RequestHandler<
		IdParams,
		ProductWithCategoryResponse | ErrorResponse
	>;
	createProduct: RequestHandler<
		NoParams,
		ProductResponse | ErrorResponse,
		CreateProductRequest
	>;
}

export function createProductHandlers(
	productService: ProductService,
): ProductHandlers {
	return {
		async getProducts(req, res) {
			try {
				const products = await productService.getProducts(req.query);
				res.status(200).json(products);
			} catch (error) {
				console.error(error);
				res.status(500).json({ message: "Internal server error" });
			}
		},
		async getProductById(req, res) {
			try {
				const product = await productService.getProductById(req.params.id);
				if (!product) {
					res.status(404).json({ message: "Product not found" });
					return;
				}
				res.status(200).json(product);
			} catch (error) {
				console.error(error);
				res.status(500).json({ message: "Internal server error" });
			}
		},
		async createProduct(req, res) {
			try {
				const product = await productService.createProduct(req.body);
				res.status(201).json(product);
			} catch (error) {
				if (error instanceof Error) {
					if (error.message === "CATEGORY_NOT_FOUND") {
						res.status(404).json({ message: "Category not found" });
						return;
					}
					if (error.message === "PRODUCT_ALREADY_EXISTS") {
						res.status(409).json({
							message: "Product already exists",
						});
						return;
					}
				}
				console.error(error);
				res.status(500).json({ message: "Internal server error" });
			}
		},
	};
}
