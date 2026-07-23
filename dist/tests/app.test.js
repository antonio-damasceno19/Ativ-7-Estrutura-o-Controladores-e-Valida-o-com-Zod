"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = __importDefault(require("node:test"));
const strict_1 = __importDefault(require("node:assert/strict"));
const app_1 = require("../app");
function withServer(fn) {
    const app = (0, app_1.createApp)();
    const server = app.listen(0);
    return new Promise((resolve, reject) => {
        server.on('listening', async () => {
            const address = server.address();
            if (!address || typeof address === 'string') {
                server.close();
                reject(new Error('Invalid server address'));
                return;
            }
            const baseUrl = `http://127.0.0.1:${address.port}`;
            try {
                resolve(await fn(baseUrl));
            }
            finally {
                server.close();
            }
        });
        server.on('error', reject);
    });
}
(0, node_test_1.default)('rejects invalid category name length with zod validation', async () => {
    await withServer(async (baseUrl) => {
        const response = await fetch(`${baseUrl}/category`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'ab' })
        });
        strict_1.default.equal(response.status, 400);
        const body = await response.json();
        strict_1.default.ok(body.errors);
        strict_1.default.match(JSON.stringify(body.errors), /too_small/);
    });
});
(0, node_test_1.default)('validates category id params with uuid schema', async () => {
    await withServer(async (baseUrl) => {
        const response = await fetch(`${baseUrl}/category/not-a-uuid`);
        strict_1.default.equal(response.status, 400);
        const body = await response.json();
        strict_1.default.ok(body.errors);
    });
});
(0, node_test_1.default)('creates and filters products correctly', async () => {
    await withServer(async (baseUrl) => {
        const createResponse = await fetch(`${baseUrl}/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Notebook',
                price: 2500,
                categoryId: '123e4567-e89b-12d3-a456-426614174000'
            })
        });
        strict_1.default.equal(createResponse.status, 201);
        const listResponse = await fetch(`${baseUrl}/products?category=123e4567-e89b-12d3-a456-426614174000`);
        strict_1.default.equal(listResponse.status, 200);
        const products = await listResponse.json();
        strict_1.default.equal(products.length, 1);
    });
});
