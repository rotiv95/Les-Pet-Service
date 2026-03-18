import prisma from '../config/prismaClient.js';
import bcrypt from 'bcryptjs';

// Epic 1: Obter Perfil Próprio do Utilizador Logado
export const getUserProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            omit: { password: true },
        });

        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Epic 1: Atualizar Perfil
export const updateUserProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const dataToUpdate = {};
        if (req.body.name) dataToUpdate.name = req.body.name;
        if (req.body.gender) dataToUpdate.gender = req.body.gender;
        if (req.body.age) dataToUpdate.age = req.body.age;
        if (req.body.bio) dataToUpdate.bio = req.body.bio;
        if (req.body.phoneNumber) dataToUpdate.phoneNumber = req.body.phoneNumber;
        if (req.body.profilePictureUrl) dataToUpdate.profilePictureUrl = req.body.profilePictureUrl;

        if (req.body.password) {
            const salt = await bcrypt.genSalt(10);
            dataToUpdate.password = await bcrypt.hash(req.body.password, salt);
        }

        const updatedUser = await prisma.user.update({
            where: { id: req.user.id },
            data: dataToUpdate,
            omit: { password: true },
        });

        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Epic 1: Admin Obtém TODOS os utilizadores (Módulo de Moderação)
export const getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            omit: { password: true },
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
