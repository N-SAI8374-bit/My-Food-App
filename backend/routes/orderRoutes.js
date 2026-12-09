import { Router } from 'express';
import { getOrders, createOrder } from '../controllers/orderController.js';

const router = Router();

router.get('/', getOrders);
router.get('/:id', getOrders);
router.post('/', createOrder);

export default router;
