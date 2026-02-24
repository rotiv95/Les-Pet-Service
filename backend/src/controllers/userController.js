import User from '../models/User.js';
import bcrypt from 'bcryptjs';

// Epic 1: Obter Perfil Próprio do Utilizador Logado
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password'] } // Não enviar a pass!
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
        const user = await User.findByPk(req.user.id);

        if (user) {
            user.name = req.body.name || user.name;
            user.gender = req.body.gender || user.gender;
            user.age = req.body.age || user.age;
            user.bio = req.body.bio || user.bio;
            user.phoneNumber = req.body.phoneNumber || user.phoneNumber;
            user.profilePictureUrl = req.body.profilePictureUrl || user.profilePictureUrl;

            if (req.body.password) {
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(req.body.password, salt);
            }

            const updatedUser = await user.save();

            res.json({
                id: updatedUser.id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                gender: updatedUser.gender,
                age: updatedUser.age,
                bio: updatedUser.bio,
                phoneNumber: updatedUser.phoneNumber,
                profilePictureUrl: updatedUser.profilePictureUrl,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Epic 1: Admin Obtém TODOS os utilizadores (Módulo de Moderação)
export const getAllUsers = async (req, res) => {
    try {
        // Apenas Staff pode ver isto (protegido depois nos routes)
        const users = await User.findAll({
            attributes: { exclude: ['password'] }
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
