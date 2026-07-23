import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(3, { message: 'Name must contain at least 3 characters' }),
  price: z.number().positive({ message: 'Price must be positive' }),
  categoryId: z.string().uuid({ message: 'Category ID must be a valid UUID' })
});

export const productQuerySchema = z.object({
  category: z.string().uuid({ message: 'Category ID must be a valid UUID' }).optional()
});

export const productParamsSchema = z.object({
  id: z.string().uuid({ message: 'Invalid UUID' })
});
