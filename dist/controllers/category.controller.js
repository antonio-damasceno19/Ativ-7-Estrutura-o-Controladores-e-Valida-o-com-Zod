"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listCategories = listCategories;
exports.getCategoryById = getCategoryById;
exports.createCategory = createCategory;
exports.updateCategory = updateCategory;
exports.deleteCategory = deleteCategory;
const crypto_1 = require("crypto");
const categories = [
    { id: '123e4567-e89b-12d3-a456-426614174000', name: 'Eletrônicos' }
];
function listCategories(req, res) {
    const parsed = req.query;
    const page = parsed.page ?? 1;
    const size = parsed.size ?? 10;
    const start = (page - 1) * size;
    const end = start + size;
    const paginated = categories.slice(start, end);
    return res.status(200).json({
        page,
        size,
        data: paginated,
        total: categories.length
    });
}
function getCategoryById(req, res) {
    const category = categories.find((item) => item.id === req.params.id);
    if (!category) {
        return res.status(404).json({ message: 'Category not found' });
    }
    return res.status(200).json(category);
}
function createCategory(req, res) {
    const category = {
        id: (0, crypto_1.randomUUID)(),
        name: req.body.name
    };
    categories.push(category);
    return res.status(201).json(category);
}
function updateCategory(req, res) {
    const category = categories.find((item) => item.id === req.params.id);
    if (!category) {
        return res.status(404).json({ message: 'Category not found' });
    }
    category.name = req.body.name;
    return res.status(200).json(category);
}
function deleteCategory(req, res) {
    const index = categories.findIndex((item) => item.id === req.params.id);
    if (index < 0) {
        return res.status(404).json({ message: 'Category not found' });
    }
    categories.splice(index, 1);
    return res.status(204).send();
}
