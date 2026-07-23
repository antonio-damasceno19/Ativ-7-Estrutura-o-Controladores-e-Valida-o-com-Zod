"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const category_controller_1 = require("../controllers/category.controller");
const category_schema_1 = require("../schemas/category.schema");
const router = (0, express_1.Router)();
function validateBody(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({
                errors: result.error.issues
            });
        }
        req.body = result.data;
        return next();
    };
}
function validateParams(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.params);
        if (!result.success) {
            return res.status(400).json({
                errors: result.error.issues
            });
        }
        req.params = result.data;
        return next();
    };
}
function validateQuery(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.query);
        if (!result.success) {
            return res.status(400).json({
                errors: result.error.issues
            });
        }
        req.query = result.data;
        return next();
    };
}
router.get('/', validateQuery(category_schema_1.categoryQueryPaginationSchema), category_controller_1.listCategories);
router.post('/', validateBody(category_schema_1.createCategorySchema), category_controller_1.createCategory);
router.get('/:id', validateParams(category_schema_1.categoryParamsSchema), category_controller_1.getCategoryById);
router.put('/:id', validateParams(category_schema_1.categoryParamsSchema), validateBody(category_schema_1.createCategorySchema), category_controller_1.updateCategory);
router.delete('/:id', validateParams(category_schema_1.categoryParamsSchema), category_controller_1.deleteCategory);
exports.default = router;
