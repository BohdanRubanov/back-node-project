import type { RequestHandler } from "express";
import type { ZodError, ZodType } from "zod";
import type {
	ValidationErrorResponse,
	ValidationIssue,
} from "../dto/common.js";

export interface RequestSchemas {
	params?: ZodType;
	query?: ZodType;
	body?: ZodType;
}

function toIssues(error: ZodError): ValidationIssue[] {
	return error.issues.map((issue) => ({
		path: issue.path.map(String).join("."),
		message: issue.message,
	}));
}

export function validate(
	schemas: RequestSchemas,
): RequestHandler<unknown, ValidationErrorResponse> {
	return (req, res, next) => {
		if (schemas.params) {
			const result = schemas.params.safeParse(req.params);
			if (!result.success) {
				res.status(400).json({
					message: "Invalid route parameters",
					errors: toIssues(result.error),
				});
				return;
			}
			req.params = result.data;
		}

		if (schemas.query) {
			const result = schemas.query.safeParse(req.query);
			if (!result.success) {
				res.status(400).json({
					message: "Invalid query parameters",
					errors: toIssues(result.error),
				});
				return;
			}
			Object.defineProperty(req, "query", {
				value: result.data,
				writable: true,
				configurable: true,
				enumerable: true,
			});
		}

		if (schemas.body) {
			const result = schemas.body.safeParse(req.body);
			if (!result.success) {
				res.status(422).json({
					message: "Invalid request body",
					errors: toIssues(result.error),
				});
				return;
			}
			req.body = result.data;
		}

		next();
	};
}
