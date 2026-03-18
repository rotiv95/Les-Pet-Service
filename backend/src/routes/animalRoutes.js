import express from 'express';
import { createAnimal, getMyAnimals, updateAnimal } from '../controllers/animalController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Client routes
router.route('/my-animals')
    .post(protect, createAnimal)
    .get(protect, getMyAnimals);

router.put('/:id', protect, updateAnimal);

export default router;
