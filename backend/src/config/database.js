import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

// Para já, vamos usar as credenciais predefinidas ou do .env
// No .env convém ter: DB_USER, DB_PASSWORD, DB_NAME, DB_HOST
const dbName = process.env.DB_NAME || 'les_pet_services';
const dbUser = process.env.DB_USER || 'postgres';
const dbPassword = process.env.DB_PASSWORD || 'adminmarti'; // Muda para a tua pass local
const dbHost = process.env.DB_HOST || 'localhost';

export const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
    host: dbHost,
    dialect: 'postgres',
    logging: false, // Define para console.log se quiseres ver as queries SQL
});

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('PostgreSQL Database connected successfully.');
        // Sincroniza os modelos com a BD (cria as tabelas se não existirem)
        // Em produção deveríamos usar migrations, mas para desenvolvimento sync() é prático
        await sequelize.sync({ alter: true });
        console.log('Database models synchronized.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
};
