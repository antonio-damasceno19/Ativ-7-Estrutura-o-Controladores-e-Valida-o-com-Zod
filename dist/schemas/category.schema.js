"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategorySchema = exports.categoryParamsSchema = exports.categoryQueryPaginationSchema = void 0;
const zod_1 = require("zod");
exports.categoryQueryPaginationSchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().positive().default(1),
    size: zod_1.z.coerce.number().int().positive().max(100).default(10)
});
exports.categoryParamsSchema = zod_1.z.object({
    id: zod_1.z.string().uuid({ message: 'Invalid UUID' })
});
exports.createCategorySchema = zod_1.z.object({
    name: zod_1.z.string().min(3, { message: 'Name must contain at least 3 characters' })
});
