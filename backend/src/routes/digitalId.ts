import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { issueDigitalId, getMyDigitalId } from '../controllers/digitalIdController.js';
const router = Router();
router.post('/issue', requireAuth, issueDigitalId);
router.get('/me', requireAuth, getMyDigitalId);
export default router;
