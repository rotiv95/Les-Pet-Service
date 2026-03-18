import express from 'express';
import { register } from '../controllers/authController.js';

const router = express.Router();

// Route: POST /api/auth/register
// Epic 0: Registo com "Toggle" (Cliente / Parceiro)
router.post('/register', register);

export default router;
