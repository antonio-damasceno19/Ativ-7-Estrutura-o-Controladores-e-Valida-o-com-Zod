import { randomUUID } from 'crypto';
import { Request, Response } from 'express';

type Category = {
  id: string;
  name: string;
};

const categories: Category[] = [
  { id: '123e4567-e89b-12d3-a456-426614174000', name: 'Eletrônicos' }
];

export function listCategories(req: Request, res: Response) {
  const parsed = req.query as { page?: number; size?: number };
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

export function getCategoryById(req: Request, res: Response) {
  const category = categories.find((item) => item.id === req.params.id);

  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  return res.status(200).json(category);
}

export function createCategory(req: Request, res: Response) {
  const category = {
    id: randomUUID(),
    name: req.body.name as string
  };

  categories.push(category);
  return res.status(201).json(category);
}

export function updateCategory(req: Request, res: Response) {
  const category = categories.find((item) => item.id === req.params.id);

  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  category.name = req.body.name as string;
  return res.status(200).json(category);
}

export function deleteCategory(req: Request, res: Response) {
  const index = categories.findIndex((item) => item.id === req.params.id);

  if (index < 0) {
    return res.status(404).json({ message: 'Category not found' });
  }

  categories.splice(index, 1);
  return res.status(204).send();
}
