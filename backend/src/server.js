import app from './app.js';
import prisma from './config/prismaClient.js';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Testar conexão à Base de Dados via Prisma
    await prisma.$connect();
    console.log('✅ PostgreSQL Database connected successfully via Prisma.');

    // Inicia o Express
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start the server:', error);
    process.exit(1);
  }
};

// Graceful shutdown — desconectar o Prisma ao parar o processo
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

startServer();
