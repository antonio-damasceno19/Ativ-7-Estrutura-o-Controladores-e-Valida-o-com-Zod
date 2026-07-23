"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const category_router_1 = __importDefault(require("./routers/category.router"));
const product_router_1 = __importDefault(require("./routers/product.router"));
function createApp() {
    const app = (0, express_1.default)();
    app.use(express_1.default.json());
    app.get('/health', (_req, res) => {
        res.status(200).json({ status: 'ok' });
    });
    app.use('/category', category_router_1.default);
    app.use('/products', product_router_1.default);
    return app;
}
exports.app = createApp();
