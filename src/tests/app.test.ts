import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app';

function withServer<T>(fn: (baseUrl: string) => Promise<T>): Promise<T> {
  const app = createApp();
  const server = app.listen(0);

  return new Promise<T>((resolve, reject) => {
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
      } finally {
        server.close();
      }
    });

    server.on('error', reject);
  });
}

test('rejects invalid category name length with zod validation', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/category`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'ab' })
    });

    assert.equal(response.status, 400);
    const body = await response.json();
    assert.ok(body.errors);
    assert.match(JSON.stringify(body.errors), /too_small/);
  });
});

test('validates category id params with uuid schema', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/category/not-a-uuid`);

    assert.equal(response.status, 400);
    const body = await response.json();
    assert.ok(body.errors);
  });
});

test('creates and filters products correctly', async () => {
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

    assert.equal(createResponse.status, 201);

    const listResponse = await fetch(`${baseUrl}/products?category=123e4567-e89b-12d3-a456-426614174000`);
    assert.equal(listResponse.status, 200);
    const products = await listResponse.json();
    assert.equal(products.length, 1);
  });
});
