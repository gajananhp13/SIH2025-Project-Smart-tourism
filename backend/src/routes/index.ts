import { Router } from 'express';
import auth from './auth.js';
import onboarding from './onboarding.js';
import digitalId from './digitalId.js';
import alerts from './alerts.js';
import docs from './docs.js';
import authority from './authority.js';

export const router = Router();
router.use('/auth', auth);
router.use('/onboarding', onboarding);
router.use('/digital-id', digitalId);
router.use('/alerts', alerts);
router.use('/docs', docs);
router.use('/authority', authority);
