import { Router } from 'express';
import {
  createCategory,
  deleteCategory,
  getCategoryById,
  listCategories,
  updateCategory
} from '../controllers/category.controller';
import {
  categoryParamsSchema,
  categoryQueryPaginationSchema,
  createCategorySchema
} from '../schemas/category.schema';
import { z } from 'zod';

const router = Router();

function validateBody(schema: z.ZodTypeAny) {
  return (req: any, res: any, next: any) => {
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

function validateParams(schema: z.ZodTypeAny) {
  return (req: any, res: any, next: any) => {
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

function validateQuery(schema: z.ZodTypeAny) {
  return (req: any, res: any, next: any) => {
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

router.get('/', validateQuery(categoryQueryPaginationSchema), listCategories);
router.post('/', validateBody(createCategorySchema), createCategory);
router.get('/:id', validateParams(categoryParamsSchema), getCategoryById);
router.put('/:id', validateParams(categoryParamsSchema), validateBody(createCategorySchema), updateCategory);
router.delete('/:id', validateParams(categoryParamsSchema), deleteCategory);

export default router;
