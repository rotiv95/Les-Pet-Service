import prisma from '../config/prismaClient.js';

// @desc    Obter todos os utilizadores
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            omit: { password: true },
            orderBy: { createdAt: 'desc' },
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
        const user = await prisma.user.findUnique({
            where: { id: req.params.id },
        });

        if (!user) {
            return res.status(404).json({ message: 'Utilizador não encontrado.' });
        }

        // Não permitir que um Admin altere o seu próprio estado
        if (user.id === req.user.id) {
            return res.status(400).json({ message: 'Não é possível suspender a própria conta.' });
        }

        const updatedUser = await prisma.user.update({
            where: { id: user.id },
            data: { isActive: !user.isActive },
        });

        res.json({
            message: `Conta do utilizador ${updatedUser.isActive ? 'ativada' : 'suspensa'} com sucesso.`, user: {
                id: updatedUser.id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                isActive: updatedUser.isActive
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
        const totalUsers = await prisma.user.count();
        const totalClients = await prisma.user.count({ where: { role: 'Client' } });
        const totalPartners = await prisma.user.count({ where: { role: 'Partner' } });
        const totalStaff = await prisma.user.count({ where: { role: 'Staff' } });
        const totalAnimals = await prisma.animal.count();

        // Para já mock metrics para preencher o Dashboard inicial, até ligarmos reservas
        res.json({
            users: {
                total: totalUsers,
                clients: totalClients,
                partners: totalPartners,
                staff: totalStaff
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
