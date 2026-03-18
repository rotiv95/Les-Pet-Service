import express from 'express';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';
import { getStats } from '../controllers/adminController.js';

const router = express.Router();

// Todas as rotas de admin exigem token de autenticação e papel de Admin/Staff
router.use(protect, adminOnly);

router.route('/stats')
    .get(getStats);

export default router;
