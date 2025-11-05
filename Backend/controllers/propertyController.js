const prisma = require('../prismaClient');

const getAllProperties = async (req, res) => {
    const { lokasi, harga_min, harga_max, categoryId } = req.query;
    const where = {};

    if (lokasi) {
        where.lokasi = {
            contains: lokasi,
            // mode: 'insensitive',
        };
    }

    if (harga_min) {
        where.harga = {
            ...where.harga,
            gte: BigInt(harga_min),
        };
    }

    if (harga_max) {
        where.harga = {
            ...where.harga,
            lte: BigInt(harga_max),
        };
    }

    if (categoryId) {
        where.categoryId = categoryId;
    }

    try {
        const properties = await prisma.property.findMany({
            where: where,
            include: {
                agent: true,
                category: true,
            },
        });
        res.status(200).json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getPropertyById = async (req, res) => {
    try {
        const { id } = req.params;
        const property = await prisma.property.findUnique({
            where: { id: id },
            include: {
                agent: true,
                category: true,
            },
        });

        if(!property) {
            return res.status(404).json({ message: 'Properti tidak ditemukan!' });
        }

        res.status(200).json(property);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllProperties,
    getPropertyById,
};
