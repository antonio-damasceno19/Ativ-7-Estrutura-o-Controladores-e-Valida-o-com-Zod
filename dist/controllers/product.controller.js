"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listProducts = listProducts;
exports.createProduct = createProduct;
exports.deleteProduct = deleteProduct;
const crypto_1 = require("crypto");
const products = [];
function listProducts(req, res) {
    const query = req.query;
    const categoryId = query.category;
    const filtered = categoryId
        ? products.filter((product) => product.categoryId === categoryId)
        : products;
    return res.status(200).json(filtered);
}
function createProduct(req, res) {
    const product = {
        id: (0, crypto_1.randomUUID)(),
        name: req.body.name,
        price: req.body.price,
        categoryId: req.body.categoryId
    };
    products.push(product);
    return res.status(201).json(product);
}
function deleteProduct(req, res) {
    const index = products.findIndex((product) => product.id === req.params.id);
    if (index < 0) {
        return res.status(404).json({ message: 'Product not found' });
    }
    products.splice(index, 1);
    return res.status(204).send();
}
