import User from '../models/User.js';
import Animal from '../models/Animal.js';

// @desc    Obter todos os utilizadores
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            order: [['createdAt', 'DESC']]
        });
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao obter utilizadores.' });
    }
};

// @desc    Ativar/Desativar utilizador (Suspender)
// @route   PUT /api/admin/users/:id/status
// @access  Private/Admin
export const toggleUserStatus = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'Utilizador não encontrado.' });
        }

        // Não permitir que um Admin altere o seu próprio estado
        if (user.id === req.user.id) {
            return res.status(400).json({ message: 'Não é possível suspender a própria conta.' });
        }

        user.isActive = !user.isActive;
        await user.save();

        res.json({
            message: `Conta do utilizador ${user.isActive ? 'ativada' : 'suspensa'} com sucesso.`, user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                isActive: user.isActive
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao alterar estado do utilizador.' });
    }
};

// @desc    Obter estatísticas globais
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getStats = async (req, res) => {
    try {
        const totalUsers = await User.count();
        const totalClients = await User.count({ where: { role: 'Client' } });
        const totalPartners = await User.count({ where: { role: 'Partner' } });
        const totalAnimals = await Animal.count();

        // Para já mock metrics para preencher o Dashboard inicial, até ligarmos reservas
        res.json({
            users: {
                total: totalUsers,
                clients: totalClients,
                partners: totalPartners
            },
            animals: {
                total: totalAnimals
            },
            reservations: {
                total: 0,
                revenue: 0
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao obter estatísticas.' });
    }
};
