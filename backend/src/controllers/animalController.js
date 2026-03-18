import prisma from '../config/prismaClient.js';

// Epic 5: Create Animal
export const createAnimal = async (req, res) => {
    try {
        const { name, species, breed, gender, age, emoji, healthIssues, behavior } = req.body;

        const animal = await prisma.animal.create({
            data: {
                name,
                species,
                breed,
                gender: gender || 'Desconhecido',
                age: age ? parseInt(age) : null,
                emoji: emoji || '🐾',
                healthIssues,
                behavior,
                ownerId: req.user.id, // Linked via JWT token
            },
        });

        res.status(201).json(animal);
    } catch (error) {
        console.error('Error creating animal:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
// Epic 5: Get My Animals
export const getMyAnimals = async (req, res) => {
    try {
        const animals = await prisma.animal.findMany({
            where: { ownerId: req.user.id },
        });

        res.json(animals);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
