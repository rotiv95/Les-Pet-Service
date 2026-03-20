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
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

export const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'Staff') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Staff only.' });
    }
};

export const authorizeRole = (...roles) => {
    return (req, res, next) => {
        if (req.user && roles.includes(req.user.role)) {
            next();
        } else {
            res.status(403).json({ message: `Access denied. Required role: ${roles.join(' or ')}` });
        }
    };
};
