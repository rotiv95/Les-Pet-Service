import prisma from '../config/prismaClient.js';

// @desc    Obter estatísticas globais
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getStats = async (req, res) => {
    try {
        const totalUsers = await prisma.user.count();
        const totalClients = await prisma.user.count({ where: { role: 'Client' } });
        const totalPartners = await prisma.user.count({ where: { role: 'Partner' } });
        const totalAnimals = await prisma.animal.count();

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
