import { z } from 'zod';

export const categoryQueryPaginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  size: z.coerce.number().int().positive().max(100).default(10)
});

export const categoryParamsSchema = z.object({
  id: z.string().uuid({ message: 'Invalid UUID' })
});

export const createCategorySchema = z.object({
  name: z.string().min(3, { message: 'Name must contain at least 3 characters' })
});
