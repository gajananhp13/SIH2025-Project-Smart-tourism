import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createAlert, listMyAlerts } from '../controllers/alertsController.js';
const router = Router();
router.post('/', requireAuth, createAlert);
router.get('/me', requireAuth, listMyAlerts);
export default router;
