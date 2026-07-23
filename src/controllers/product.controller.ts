import { randomUUID } from 'crypto';
import { Request, Response } from 'express';

type Product = {
  id: string;
  name: string;
  price: number;
  categoryId: string;
};

const products: Product[] = [];

export function listProducts(req: Request, res: Response) {
  const query = req.query as { category?: string };
  const categoryId = query.category;

  const filtered = categoryId
    ? products.filter((product) => product.categoryId === categoryId)
    : products;

  return res.status(200).json(filtered);
}

export function createProduct(req: Request, res: Response) {
  const product = {
    id: randomUUID(),
    name: req.body.name as string,
    price: req.body.price as number,
    categoryId: req.body.categoryId as string
  };

  products.push(product);
  return res.status(201).json(product);
}

export function deleteProduct(req: Request, res: Response) {
  const index = products.findIndex((product) => product.id === req.params.id);

  if (index < 0) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products.splice(index, 1);
  return res.status(204).send();
}
