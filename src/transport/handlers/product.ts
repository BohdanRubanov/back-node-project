import type { RequestHandler } from "express";
import type { ProductService } from "../../services/product/product.types.js";
import type { ErrorResponse, IdParams, NoParams } from "../dto/common.js";
import type { CreateProductRequest } from "../dto/product/requests.js";
import type {
	ProductResponse,
	ProductWithCategoryResponse,
} from "../dto/product/responses.js";

export interface ProductHandlers {
	getProducts: RequestHandler<
		NoParams,
		ProductWithCategoryResponse[] | ErrorResponse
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
				const { take, categoryId } = req.query;
				const takeNumber = take === undefined ? undefined : Number(take);
				const categoryIdNumber =
					categoryId === undefined ? undefined : Number(categoryId);

				if (
					takeNumber !== undefined &&
					(!Number.isInteger(takeNumber) || takeNumber <= 0)
				) {
					res.status(400).json({
						message: "take must be a positive integer",
					});
					return;
				}
				if (
					categoryIdNumber !== undefined &&
					(!Number.isInteger(categoryIdNumber) || categoryIdNumber <= 0)
				) {
					res.status(400).json({ message: "Invalid category id" });
					return;
				}

				const products = await productService.getProducts({
					take: takeNumber,
					categoryId: categoryIdNumber,
				});
				res.status(200).json(products);
			} catch (error) {
				console.error(error);
				res.status(500).json({ message: "Internal server error" });
			}
		},
		async getProductById(req, res) {
			try {
				const productId = Number(req.params.id);
				if (!Number.isInteger(productId) || productId <= 0) {
					res.status(400).json({
						message: "id must be a positive integer",
					});
					return;
				}
				const product = await productService.getProductById(productId);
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
				const body = req.body;
				if (body === null || typeof body !== "object" || Array.isArray(body)) {
					res.status(422).json({ message: "Invalid product data" });
					return;
				}

				const { name, price, image, categoryId } = body;
				if (
					typeof name !== "string" ||
					name.trim().length === 0 ||
					typeof price !== "number" ||
					!Number.isInteger(price) ||
					price <= 0 ||
					typeof categoryId !== "number" ||
					!Number.isInteger(categoryId) ||
					categoryId <= 0 ||
					(image !== undefined && typeof image !== "string")
				) {
					res.status(422).json({ message: "Invalid product data" });
					return;
				}

				const product = await productService.createProduct({
					name,
					price,
					image,
					categoryId,
				});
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
