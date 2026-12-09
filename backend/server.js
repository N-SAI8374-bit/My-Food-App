import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/index.js';
import pool from './config/database.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'FlavorFleet Node.js + Express.js API is running',
    endpoints: [
      '/api/health',
      '/api/auth',
      '/api/categories',
      '/api/coupons',
      '/api/foods',
      '/api/orders',
    ],
  });
});

app.use('/api', apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`FlavorFleet Express server running on http://localhost:${PORT}`);
});

export { pool };
export default app;
