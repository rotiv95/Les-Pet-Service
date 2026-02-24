import express from 'express';
import { createAnimal, getMyAnimals, getAllAnimals, updateAnimal } from '../controllers/animalController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Client routes
router.route('/my-animals')
    .post(protect, createAnimal)
    .get(protect, getMyAnimals);

router.put('/:id', protect, updateAnimal);

// Admin routes
router.get('/all', protect, adminOnly, getAllAnimals);

export default router;
