import jwt from 'jsonwebtoken';
import prisma from '../config/prismaClient.js';

export const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super_secret_key_123');

            req.user = await prisma.user.findUnique({
                where: { id: decoded.id },
                omit: { password: true },
            });
            next();
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

export const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'Staff') {
        next();
    } else {
        res.status(403).json({ message: 'Not authorized as an Admin' });
    }
};
