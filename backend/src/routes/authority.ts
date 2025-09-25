import { Router } from 'express';
import { verifyDigitalId, listRecentAlerts, createEFIR } from '../controllers/authorityController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/verify', requireAuth, verifyDigitalId);
router.get('/alerts', requireAuth, listRecentAlerts);
router.post('/efir', requireAuth, createEFIR);

export default router;
