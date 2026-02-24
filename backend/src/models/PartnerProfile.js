import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import User from './User.js';

const PartnerProfile = sequelize.define('PartnerProfile', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    experienceYears: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    providesSitting: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    providesWalking: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    providesTaxi: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    pricePerHour: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
    },
    averageRating: {
        type: DataTypes.DECIMAL(3, 2),
        defaultValue: 0.00,
    },
    totalReviews: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    status: {
        type: DataTypes.ENUM('Pending', 'Approved', 'Rejected', 'Suspended'),
        defaultValue: 'Pending', // Épico 1: Staff aprova o Partner
    }
}, {
    timestamps: true,
});

// Relacionamento 1 para 1 -> Cada Utilizador (Parceiro) tem 1 Perfil de Parceiro
User.hasOne(PartnerProfile, { foreignKey: 'userId', onDelete: 'CASCADE' });
PartnerProfile.belongsTo(User, { foreignKey: 'userId' });

export default PartnerProfile;
