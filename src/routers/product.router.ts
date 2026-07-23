import { Router } from 'express';
import { createProduct, deleteProduct, listProducts } from '../controllers/product.controller';
import { createProductSchema, productParamsSchema, productQuerySchema } from '../schemas/product.schema';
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

router.get('/', validateQuery(productQuerySchema), listProducts);
router.post('/', validateBody(createProductSchema), createProduct);
router.delete('/:id', validateParams(productParamsSchema), deleteProduct);

export default router;
