import Animal from '../models/Animal.js';

// Epic 5: Create Animal
export const createAnimal = async (req, res) => {
    try {
        const { name, species, breed, gender, age, emoji, healthIssues, behavior } = req.body;

        const animal = await Animal.create({
            name,
            species,
            breed,
            gender: gender || 'Desconhecido',
            age: age ? parseInt(age) : null,
            emoji: emoji || '🐾',
            healthIssues,
            behavior,
            ownerId: req.user.id // Linked via JWT token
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
        const animal = await Animal.findOne({
            where: { id: req.params.id, ownerId: req.user.id }
        });

        if (!animal) {
            return res.status(404).json({ message: 'Animal not found or you are not the owner.' });
        }

        const { name, species, breed, gender, age, emoji, healthIssues, behavior } = req.body;

        animal.name = name || animal.name;
        animal.species = species || animal.species;
        animal.breed = breed || animal.breed;
        animal.gender = gender || animal.gender;
        animal.age = age ? parseInt(age) : animal.age;
        animal.emoji = emoji || animal.emoji;
        animal.healthIssues = healthIssues || animal.healthIssues;
        animal.behavior = behavior || animal.behavior;

        const updatedAnimal = await animal.save();
        res.json(updatedAnimal);

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Epic 5: Get My Animals
export const getMyAnimals = async (req, res) => {
    try {
        const animals = await Animal.findAll({
            where: { ownerId: req.user.id }
        });

        res.json(animals);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Epic 5: Get All Animals (Admin/Staff only)
export const getAllAnimals = async (req, res) => {
    try {
        const animals = await Animal.findAll({
            include: ['Owner']
        });
        res.json(animals);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
