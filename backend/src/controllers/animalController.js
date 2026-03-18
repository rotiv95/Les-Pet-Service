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

// Epic 5: Update Animal
export const updateAnimal = async (req, res) => {
    try {
        const animal = await prisma.animal.findFirst({
            where: { id: req.params.id, ownerId: req.user.id },
        });

        if (!animal) {
            return res.status(404).json({ message: 'Animal not found or you are not the owner.' });
        }

        const { name, species, breed, gender, age, emoji, healthIssues, behavior } = req.body;

        const updatedAnimal = await prisma.animal.update({
            where: { id: animal.id },
            data: {
                name: name || animal.name,
                species: species || animal.species,
                breed: breed || animal.breed,
                gender: gender || animal.gender,
                age: age ? parseInt(age) : animal.age,
                emoji: emoji || animal.emoji,
                healthIssues: healthIssues || animal.healthIssues,
                behavior: behavior || animal.behavior,
            },
        });

        res.json(updatedAnimal);
    } catch (error) {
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

// Epic 5: Get All Animals (Admin/Staff only)
export const getAllAnimals = async (req, res) => {
    try {
        const animals = await prisma.animal.findMany({
            include: { owner: true },
        });
        res.json(animals);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
