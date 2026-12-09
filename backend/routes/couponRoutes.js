import { Router } from 'express';
import { validateCoupon } from '../controllers/couponController.js';

const router = Router();

router.post('/', validateCoupon);

export default router;
