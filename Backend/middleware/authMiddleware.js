const jwt = require('jsonwebtoken');
const prisma = require('../prismaClient');

const authMiddleware = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.user = await prisma.user.findUnique({
                where: { id: decoded.userId },
                select: { id: true, email: true, nama: true },
            });

            if (req.user) {
                next();
            } else {
                throw new Error('User tidak ditemukan');
            }

        } catch (error) {
            console.log(error);
            res.status(401).json({ message: 'Otentikasi gagal, token tidak valid' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Otentikasi gagal, tidak ada token' });
    }
};

module.exports = authMiddleware;
