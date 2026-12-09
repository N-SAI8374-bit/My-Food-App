import { Router } from 'express';
import authRoutes from './authRoutes.js';
import categoryRoutes from './categoryRoutes.js';
import couponRoutes from './couponRoutes.js';
import foodRoutes from './foodRoutes.js';
import orderRoutes from './orderRoutes.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({ success: true, status: 'ok', service: 'flavorfleet-backend' });
});

router.use('/auth', authRoutes);
router.use('/categories', categoryRoutes);
router.use('/coupons', couponRoutes);
router.use('/foods', foodRoutes);
router.use('/orders', orderRoutes);

export default router;
