"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_controller_1 = require("../controllers/product.controller");
const product_schema_1 = require("../schemas/product.schema");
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
router.get('/', validateQuery(product_schema_1.productQuerySchema), product_controller_1.listProducts);
router.post('/', validateBody(product_schema_1.createProductSchema), product_controller_1.createProduct);
router.delete('/:id', validateParams(product_schema_1.productParamsSchema), product_controller_1.deleteProduct);
exports.default = router;
