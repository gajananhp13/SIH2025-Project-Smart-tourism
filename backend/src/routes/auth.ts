import { Router } from 'express';
import { login, register, demoLogin, logout } from '../controllers/authController.js';
const router = Router();
router.post('/register', register);
router.post('/login', login);
router.post('/demo', demoLogin);
router.post('/logout', logout);
export default router;
