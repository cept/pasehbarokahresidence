const prisma = require('../prismaClient');

const getDashboardStats = async (req, res) => {
    try {
        // new inquiries selama 7 hari
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const [
            totalProperties,
            totalInquiries,
            totalAgents,
            totalCategories,
            recentInquiries
        ] = await prisma.$transaction([
            prisma.property.count(),
            prisma.inquiry.count(),
            prisma.agent.count(),
            prisma.category.count(),
            prisma.inquiry.findMany({
                where: {
                    createdAt: {
                        gte: sevenDaysAgo,
                    },
                },
                take: 5,
                orderBy: {
                    createdAt: 'desc',
                },
                include: {
                    property: {
                        select: {
                            nama_properti: true,
                        },
                    },
                },
            }),
        ]);

        res.status(200).json({
            totalProperties,
            totalInquiries,
            totalAgents,
            totalCategories,
            recentInquiries,
        })

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    getDashboardStats,
};