import { Router } from 'express';
import { handleAuth } from '../controllers/authController.js';

const router = Router();

router.post('/', handleAuth);

export default router;
