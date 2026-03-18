import express from 'express';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

// Route: POST /api/auth/register
// Epic 0: Registo com "Toggle" (Cliente / Parceiro)
router.post('/register', register);

// Route: POST /api/auth/login
// Epic 0: Login Único
router.post('/login', login);

export default router;
