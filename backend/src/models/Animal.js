import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import User from './User.js';

const Animal = sequelize.define('Animal', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    species: {
        type: DataTypes.STRING, // Ex: Cão, Gato, Pássaro
        allowNull: false,
    },
    breed: {
        type: DataTypes.STRING, // Ex: Labrador, Persa
        allowNull: true,
    },
    gender: {
        type: DataTypes.ENUM('Masculino', 'Feminino', 'Desconhecido'),
        defaultValue: 'Desconhecido',
        allowNull: true,
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    emoji: {
        type: DataTypes.STRING(10), // Guardar emojis tipo 🐶, 🐱, 🦜
        defaultValue: '🐾',
        allowNull: true,
    },
    profilePictureUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    healthIssues: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    behavior: {
        type: DataTypes.TEXT, // Ex: Amigável, Agressivo com cães, etc
        allowNull: true,
    },
}, {
    timestamps: true,
});

// Relacionamento 1 para N -> 1 Cliente pode ter vários Animais
User.hasMany(Animal, { foreignKey: 'ownerId', onDelete: 'CASCADE' });
Animal.belongsTo(User, { foreignKey: 'ownerId', as: 'Owner' });

export default Animal;
