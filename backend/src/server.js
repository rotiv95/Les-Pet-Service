import app from './app.js';
import { connectDB } from './config/database.js';
import User from './models/User.js'; // Importa para forçar o Sequelize a sincronizar esta tabela
import PartnerProfile from './models/PartnerProfile.js'; // Sincroniza tabela PartnerProfile
import Animal from './models/Animal.js'; // Sincroniza tabela Animal

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Liga e sincroniza a Base de Dados
    await connectDB();

    // Inicia o Express
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start the server:', error);
    process.exit(1);
  }
};

startServer();
