import { Router } from 'express';
import { getFoods } from '../controllers/foodController.js';

const router = Router();

router.get('/', getFoods);

export default router;
