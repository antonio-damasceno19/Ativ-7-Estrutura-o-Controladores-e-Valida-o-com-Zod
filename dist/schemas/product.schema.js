"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productParamsSchema = exports.productQuerySchema = exports.createProductSchema = void 0;
const zod_1 = require("zod");
exports.createProductSchema = zod_1.z.object({
    name: zod_1.z.string().min(3, { message: 'Name must contain at least 3 characters' }),
    price: zod_1.z.number().positive({ message: 'Price must be positive' }),
    categoryId: zod_1.z.string().uuid({ message: 'Category ID must be a valid UUID' })
});
exports.productQuerySchema = zod_1.z.object({
    category: zod_1.z.string().uuid({ message: 'Category ID must be a valid UUID' }).optional()
});
exports.productParamsSchema = zod_1.z.object({
    id: zod_1.z.string().uuid({ message: 'Invalid UUID' })
});
