import express from 'express';
import categoryRouter from './routers/category.router';
import productRouter from './routers/product.router';

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.use('/category', categoryRouter);
  app.use('/products', productRouter);

  return app;
}

export const app = createApp();
