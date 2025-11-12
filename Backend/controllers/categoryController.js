const prisma = require('../prismaClient');

const getAllCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany();
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getCategoryById = async (req, res) => {
    const { id } = req.params;

    try {
        const category = await prisma.category.findUnique({
            where: { id: id },
        });

        if (!category) {
            return res.status(404).json({ message: 'Kategori tidak ditemukan!' });
        }

        res.status(200).json(category);
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const createCategory = async (req, res) => {
    if (!req.user) {
        return res.status(403).json({ message: 'Akses ditolak' });
    }

    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ message: 'Field wajib diisi' });
    }

    try {
        const newCategory = await prisma.category.create({
            data: {
                name,
            },
        });

        res.status(201).json(newCategory);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const updateCategory = async (req, res) => {
    if(!req.user) {
        return res.status(403).json({ message: 'Akses ditolak' });
    }

    const { id } = req.params;
    const { name } = req.body;

    try {
        const updateCategory = await prisma.category.update({
            where: { id : id },
            data: {
                name,
            },
        });

        res.status(200).json(updateCategory);

    } catch (error) {
        console.error(error);
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Category tidak ditemukan' });
        }
        res.status(500).json({ message: error.message });
    }
};

const deleteCategory = async (req, res) => {
    const { id } = req.params;

    if (!req.user) {
        return res.status(403).json({ message: 'Akses ditolak' });
    }

    try {
        await prisma.category.delete({
            where: { id: id },
        });

        res.status(200).json({ message: 'Kategori berhasil dihapus' });

    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Kategori tidak ditemukan' });
        }
        console.error("Error saat menghapus kategori:", error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = { 
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
