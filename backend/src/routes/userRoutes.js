import express from 'express';
import { getUserProfile, updateUserProfile, getAllUsers } from '../controllers/userController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

// User Route: Obter e Atualizar Perfil
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);

// Admin Route: Ver todos os utilizadores
router.get('/', protect, adminOnly, getAllUsers);

export default router;
