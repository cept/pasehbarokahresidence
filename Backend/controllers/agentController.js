const prisma = require('../prismaClient');

const getAllAgents = async (req, res) => {
    try {
        const agents = await prisma.agent.findMany();
        res.status(200).json(agents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAgentById = async (req, res) => {
    const { id } = req.params;

    try {
        const agent = await prisma.agent.findUnique({
            where: { id: id },
        });

        if (!agent) {
            return res.status(404).json({ message: 'Agen tidak ditemukan!' });
        }

        res.status(200).json(agent);
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const createAgent = async (req, res) => {
    if (!req.user) {
        return res.status(403).json({ message: 'Akses ditolak' });
    }

    const { nama, email, nomor_wa } = req.body;

    if (!nama || !email || !nomor_wa) {
        return res.status(400).json({ message: 'Field wajib diisi' });
    }

    try {
        const newAgent = await prisma.agent.create({
            data: {
                nama,
                email,
                nomor_wa,
            },
        });

        res.status(201).json(newAgent);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const updateAgent = async (req, res) => {
    if(!req.user) {
        return res.status(403).json({ message: 'Akses ditolak' });
    }

    const { id } = req.params;
    const { nama, email, nomor_wa } = req.body;

    try {
        const updateAgent = await prisma.agent.update({
            where: { id : id },
            data: {
                nama,
                email,
                nomor_wa,
            },
        });

        res.status(200).json(updateAgent);

    } catch (error) {
        console.error(error);
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Agent tidak ditemukan' });
        }
        res.status(500).json({ message: error.message });
    }
};

const deleteAgent = async (req, res) => {
    const { id } = req.params;

    if (!req.user) {
        return res.status(403).json({ message: 'Akses ditolak' });
    }

    try {
        await prisma.agent.delete({
            where: { id: id },
        });

        res.status(200).json({ message: 'Agent berhasil dihapus' });

    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Agent tidak ditemukan' });
        }
        console.error("Error saat menghapus agent:", error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = { 
    getAllAgents,
    getAgentById,
    createAgent,
    updateAgent,
    deleteAgent
};
